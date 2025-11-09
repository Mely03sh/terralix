/**
 * TERRALIX Backend - con Streaming + SQLite + Ollama local
 * --------------------------------------------------------
 */

import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import fs from "fs";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

const PORT = 3001;
const COMMUNITY = "Retiro de los Pérez";
const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";
const OLLAMA_MODEL = "terralix";

//Ruta y conexión SQLite
const DB_PATH = path.join(process.cwd(), "terralix.db");
let db;

// Inicializar base de datos
async function initDb() {
  if (!fs.existsSync(path.dirname(DB_PATH))) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }

  db = await open({ filename: DB_PATH, driver: sqlite3.Database });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      community TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      last_active DATETIME
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user TEXT,
      community TEXT,
      role TEXT,
      content TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log(`Base de datos lista (${COMMUNITY})`);
}
await initDb();

// Guardar mensaje
async function saveMessage(user, role, content) {
  try {
    await db.run(
      "INSERT INTO messages (user, community, role, content) VALUES (?, ?, ?, ?)",
      user || "Agricultor anónimo",
      COMMUNITY,
      role,
      content
    );
  } catch (err) {
    console.error("Error guardando mensaje:", err.message);
  }
}

//Endpoint de prueba
app.get("/", (req, res) => {
  res.send({
    ok: true,
    msg: `Backend TERRALIX (local - ${COMMUNITY}) operativo`,
  });
});

//Chat con streaming limpio desde Ollama (JSON seguro)
app.post("/api/chat", async (req, res) => {
  const { message, user } = req.body;
  if (!message) return res.status(400).json({ error: "Falta campo 'message'." });

  await saveMessage(user, "user", message);

  const systemPrompt = `Eres TERRALIX, un asistente agrícola experto en el Caribe colombiano.
Hablas con agricultores de la comunidad "${COMMUNITY}" usando un tono cercano, empático y educativo.`;

  const prompt = `${systemPrompt}\n\nUsuario: ${message}\nTerralix:`;

  try {
    const response = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt,
        stream: true,
      }),
    });

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let buffer = "";
    let finalResponse = "";

    for await (const chunk of response.body) {
      buffer += chunk.toString();

      const parts = buffer.split("\n");
      buffer = parts.pop(); // guarda el fragmento incompleto

      for (const part of parts) {
        if (!part.trim()) continue;
        try {
          const data = JSON.parse(part);
          if (data.response) {
            res.write(`data: ${data.response}\n\n`);
            finalResponse += data.response;
          }
        } catch {
          // ignorar fragmentos incompletos
        }
      }
    }

    await saveMessage(user, "assistant", finalResponse);
    res.write("data: [END]\n\n");
    res.end();

  } catch (err) {
    console.error("Error en /api/chat:", err.message);
    res.status(500).send("Error al comunicarse con Ollama.");
  }
});


//Historial
app.get("/api/history", async (req, res) => {
  try {
    const rows = await db.all(
      "SELECT * FROM messages WHERE community = ? ORDER BY id ASC;",
      COMMUNITY
    );
    res.json({ messages: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Limpiar historial
app.post("/api/clear-history", async (req, res) => {
  try {
    await db.run("DELETE FROM messages WHERE community = ?;", COMMUNITY);
    res.json({ ok: true, msg: "Historial borrado." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`TERRALIX backend escuchando en http://localhost:${PORT}`);
  console.log(` Modelo: ${OLLAMA_MODEL}`);
});
