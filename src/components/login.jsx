import React, { useState } from "react";
import fondo from "../assets/fondo2.jpg";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) return;
    onLogin({ name: trimmed });
  };

  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center text-center"
      style={{
        backgroundImage: `linear-gradient(rgba(10, 30, 10, 0.55), rgba(10, 30, 10, 0.55)), url(${fondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/*  Contenedor principal */}
      <div
        className="p-4 p-md-5 rounded-5 shadow-lg d-flex flex-column align-items-center"
        style={{
          width: "90%",
          maxWidth: "380px",
          background: "rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(15px)",
          boxShadow: "0 0 25px rgba(0,0,0,0.25)",
        }}
      >
        {/* Logo */}
        <img
          src="/src/assets/Terralix.png"
          alt="Terralix"
          width="90"
          height="90"
          className="rounded-circle mb-3 border border-light"
          style={{
            boxShadow: "0 0 15px rgba(255,255,255,0.5)",
            backgroundColor: "rgba(255,255,255,0.85)",
          }}
        />

        {/*  Título y subtítulo */}
        <h2
          className="fw-bold mb-1"
          style={{
            color: "#ffffff",
            textShadow: "0 0 10px rgba(0,0,0,0.4)",
          }}
        >
          Bienvenido a TERRALIX
        </h2>
        <p
          className="text-light mb-4"
          style={{
            fontSize: "0.9rem",
            opacity: 0.9,
            textShadow: "0 1px 4px rgba(0,0,0,0.5)",
          }}
        >
          Tecnología agrícola
        </p>

        {/*  Formulario */}
        <form
          onSubmit={handleSubmit}
          style={{ width: "100%", maxWidth: "300px" }}
        >
          <input
            type="text"
            className="form-control text-center mb-3 fw-semibold"
            placeholder="Tu nombre..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={30}
            style={{
              backgroundColor: "rgba(255,255,255,0.85)",
              border: "2px solid #2e7d32",
              color: "#1b4332",
              borderRadius: "30px",
              padding: "10px",
              transition: "0.3s",
            }}
            onFocus={(e) => (e.target.style.backgroundColor = "rgba(255,255,255,1)")}
            onBlur={(e) => (e.target.style.backgroundColor = "rgba(255,255,255,0.85)")}
          />

          <button
            type="submit"
            className="btn w-100 fw-bold rounded-pill"
            style={{
              background: "linear-gradient(90deg, #2e7d32, #66bb6a)",
              color: "white",
              border: "none",
              boxShadow: "0 0 10px rgba(0,0,0,0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.target.style.background = "linear-gradient(90deg, #43a047, #81c784)")
            }
            onMouseLeave={(e) =>
              (e.target.style.background = "linear-gradient(90deg, #2e7d32, #66bb6a)")
            }
          >
            Entrar
          </button>
        </form>

        {/*  Pie de página */}
        <div className="mt-4 small text-white-50">
          <em>“© 2025 TERRALIX — Desarrollado por Melisa Sierra & Mevis Causil
            ”</em>
        </div>
      </div>
    </div>
  );
}
