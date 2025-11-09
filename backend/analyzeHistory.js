/**
 *  TERRALIX - Analizador de Historial de Conversación
 * -----------------------------------------------------
 * Este script lee la base de datos SQLite generada por el backend
 * y produce métricas útiles para evaluación de uso e investigación. en un futuro
 */

import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import fs from "fs";

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), "terralix.db");

async function analyze() {
  if (!fs.existsSync(DB_PATH)) {
    console.error(" No se encontró la base de datos en:", DB_PATH);
    process.exit(1);
  }

  const db = await open({ filename: DB_PATH, driver: sqlite3.Database });
  const rows = await db.all("SELECT * FROM messages ORDER BY id ASC;");

  if (!rows.length) {
    console.log(" No hay mensajes registrados aún.");
    process.exit(0);
  }

  const total = rows.length;
  const userMsgs = rows.filter((r) => r.role === "user");
  const botMsgs = rows.filter((r) => r.role === "assistant");
  const sysMsgs = rows.filter((r) => r.role === "system");

  const avgUserLen = (
    userMsgs.reduce((acc, m) => acc + m.content.length, 0) / userMsgs.length
  ).toFixed(1);

  const avgBotLen = (
    botMsgs.reduce((acc, m) => acc + m.content.length, 0) / botMsgs.length
  ).toFixed(1);

  const start = new Date(rows[0].timestamp);
  const end = new Date(rows[rows.length - 1].timestamp);
  const durationMin = ((end - start) / 60000).toFixed(1);

  //  Conteo de palabras más frecuentes (simple)
  const textAll = rows.map((r) => r.content.toLowerCase()).join(" ");
  const words = textAll.match(/\b[a-záéíóúñü]+/gi) || [];
  const freq = {};
  words.forEach((w) => {
    if (w.length > 3) freq[w] = (freq[w] || 0) + 1;
  });
  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  console.log("=======================================");
  console.log(" ANÁLISIS DE HISTORIAL TERRALIX");
  console.log("=======================================\n");
  console.log(` Total de mensajes: ${total}`);
  console.log(` Mensajes de usuario: ${userMsgs.length}`);
  console.log(` Mensajes del asistente: ${botMsgs.length}`);
  console.log(`  Mensajes del sistema: ${sysMsgs.length}`);
  console.log(` Duración total: ${durationMin} minutos`);
  console.log(`  Promedio longitud usuario: ${avgUserLen} caracteres`);
  console.log(` Promedio longitud asistente: ${avgBotLen} caracteres\n`);

  console.log(" Palabras más frecuentes:");
  topWords.forEach(([word, count]) => {
    console.log(`   - ${word}: ${count} veces`);
  });

  console.log("\n Análisis completado con éxito.\n");

  await db.close();
}

analyze().catch((err) => {
  console.error(" Error al analizar historial:", err.message);
});
