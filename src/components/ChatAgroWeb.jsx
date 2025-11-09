import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function ChatTerralix({ userName = "Agricultor Pérez", onLogout }) {
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const chatEndRef = useRef(null);

  // Scroll automático
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  //Cargar historial inicial
  useEffect(() => {
    fetch(`${API_BASE}/api/history`)
      .then((res) => res.json())
      .then((data) => {
        if (data.messages?.length > 0) {
          setMessages(data.messages);
        } else {
          setMessages([
            {
              id: 1,
              role: "system",
              content: ` ¡Hola ${userName}! Soy TERRALIX, tu asistente agrícola. ¿En qué puedo ayudarte hoy?`,
            },
          ]);
        }
      })
      .catch(() => {
        setMessages([
          {
            id: 1,
            role: "system",
            content: ` ¡Hola ${userName}! Soy TERRALIX, tu asistente agrícola. ¿En qué puedo ayudarte hoy?`,
          },
        ]);
      });
  }, [userName]);

 //Enviar mensaje
const sendMessage = async () => {
  if (!input.trim()) return;

  const userMsg = { id: Date.now(), role: "user", content: input };
  setMessages((prev) => [...prev, userMsg]);
  setInput("");
  setIsStreaming(true);

  const assistantMsg = { id: Date.now() + 1, role: "assistant", content: "" };
  setMessages((prev) => [...prev, assistantMsg]);

  try {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input, user: userName }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let fullText = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      let chunk = decoder.decode(value);

      //Limpieza del streaming
      const cleanChunk = chunk
        .replace(/data:\s*/g, "")  // elimina prefijos "data:"
        .replace(/\[END\]/g, "")   // elimina la marca de fin
        .replace(/\n+/g, " ")      // elimina saltos de línea extra
        .trim();

      if (!cleanChunk) continue;

      fullText += cleanChunk + " ";

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].content = fullText;
        return updated;
      });
    }

    setIsStreaming(false);
  } catch (err) {
    console.error("Error al conectar con Terralix:", err);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 2,
        role: "assistant",
        content: "No se pudo conectar con Terralix. Revisa tu backend u Ollama.",
      },
    ]);
    setIsStreaming(false);
  }
};

  //Limpiar historial
  const clearHistory = async () => {
    await fetch(`${API_BASE}/api/clear-history`, { method: "POST" });
    setMessages([
      {
        id: 1,
        role: "system",
        content: ` ¡Hola ${userName}! Soy TERRALIX. Comencemos desde cero.`,
      },
    ]);
  };

  // Estilos
  const bgMain = highContrast ? "#111" : "linear-gradient(180deg,#e8f5e9,#c8e6c9)";
  const cardBg = highContrast ? "#222" : "#fff";
  const userBg = "#2e7d32";
  const assistantBg = highContrast ? "#333" : "#f9fff9";
  const textColor = highContrast ? "#fff" : "#000";

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        background: bgMain,
        color: textColor,
        minHeight: "100vh",
        padding: "10px",
      }}
    >
      {/* MAIN CHAT CARD */}
      <div
        className="card shadow-lg border-0 w-100"
        style={{
          maxWidth: "950px",
          height: "90vh",
          borderRadius: "20px",
          backgroundColor: cardBg,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <div
          className="d-flex align-items-center p-3 text-white"
          style={{
            background: "linear-gradient(90deg,#2e7d32,#388e3c)",
            borderRadius: "20px 20px 0 0",
          }}
        >
          <img
            src="/src/assets/Terralix.png"
            alt="Terralix"
            width="55"
            className="rounded-circle border border-light me-3"
          />
          <div>
            <h5 className="mb-0 fw-bold fs-5">TERRALIX</h5>
            <small className="text-white-50">
              ¡Hola, {userName}! Conectado
            </small>
          </div>

          <div className="ms-auto d-flex gap-2">
            <button
              onClick={() => setHighContrast((prev) => !prev)}
              className="btn btn-sm btn-light"
              title="Modo claro/oscuro"
            >
              <i className="bi bi-moon-stars"></i>
            </button>
            <button
              onClick={() => setShowHistory(true)}
              className="btn btn-sm btn-light"
              title="Ver historial"
            >
              <i className="bi bi-clock-history"></i>
            </button>
            <button
              onClick={clearHistory}
              className="btn btn-sm btn-danger"
              title="Limpiar chat"
            >
              <i className="bi bi-trash"></i>
            </button>
            <button
              onClick={onLogout}
              className="btn btn-sm btn-warning"
              title="Cerrar sesión"
            >
              <i className="bi bi-box-arrow-right"></i>
            </button>
          </div>
        </div>

        {/* CHAT BODY */}
        <div
          className="flex-grow-1 p-3"
          style={{
            overflowY: "auto",
            backgroundColor: assistantBg,
          }}
        >
          <ul className="list-unstyled mb-0">
            {messages.map((msg) => (
              <li
                key={msg.id}
                className={`d-flex mb-3 ${msg.role === "user" ? "justify-content-end" : "justify-content-start"
                  }`}
              >
                <div
                  className="p-3 rounded-4 shadow-sm"
                  style={{
                    backgroundColor:
                      msg.role === "user" ? userBg : msg.role === "assistant" ? "#fff" : "#ffc107",
                    color: msg.role === "user" ? "white" : "black",
                    fontSize: "1rem",
                    lineHeight: "1.5",
                    maxWidth: "80%",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}
                >
                  <ReactMarkdown
                    children={msg.content}
                    components={{
                      p: ({ node, ...props }) => (
                        <p style={{ marginBottom: "8px" }} {...props} />
                      ),
                      strong: ({ node, ...props }) => (
                        <strong style={{ color: "#2e7d32" }} {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul style={{ marginLeft: "20px", listStyleType: "disc" }} {...props} />
                      ),
                    }}
                  />
                </div>
              </li>
            ))}
            {isStreaming && <li className="text-muted">Terralix está escribiendo...</li>}
            <div ref={chatEndRef} />
          </ul>
        </div>

        {/* INPUT AREA */}
        <div
          className="card-footer border-0 p-3 d-flex align-items-center"
          style={{ borderRadius: "0 0 20px 20px" }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Escribe tu mensaje..."
            className="form-control border-success rounded-pill px-3"
            style={{
              flexGrow: 1,
              resize: "none",
              fontSize: "1rem",
              height: "48px",
            }}
          />
          <button
            onClick={sendMessage}
            disabled={isStreaming}
            className="btn btn-success rounded-circle ms-2"
            style={{ width: "50px", height: "50px" }}
          >
            {isStreaming ? "..." : <i className="bi bi-send fs-5"></i>}
          </button>
        </div>
      </div>

      {/* HISTORIAL MODAL */}
      {showHistory && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-success">
              <div className="modal-header text-white" style={{ background: "#2e7d32" }}>
                <h5 className="modal-title"> Historial de conversaciones</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowHistory(false)}
                ></button>
              </div>
              <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                {messages.length <= 1 ? (
                  <p>No hay historial guardado.</p>
                ) : (
                  <ul className="list-group">
                    {messages
                      .filter((msg) => msg.role !== "system")
                      .map((msg) => (
                        <li
                          key={msg.id}
                          className={`list-group-item ${msg.role === "user" ? "list-group-item-success" : "list-group-item-light"
                            }`}
                        >
                          <strong>{msg.role === "user" ? "👤 Tú:" : "🤖 Terralix:"}</strong>{" "}
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-outline-success"
                  onClick={() => setShowHistory(false)}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      {/* FOOTER */}
      <div
        className="position-absolute bottom-0 start-50 translate-middle-x text-muted small mb-2 text-center"
        style={{
          fontSize: "0.9rem",
          fontWeight: "500",
          letterSpacing: "0.3px",
          color: "#555",
        }}
      >
        © 2025 <strong>TERRALIX</strong> — Desarrollado por{" "}
        <strong>Melisa Sierra</strong> & <strong>Mevis Causil</strong>
      </div>

    </div>
  );
} 