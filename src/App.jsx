import React, { useState, useEffect } from "react";
import ChatAgroWeb from "./components/ChatAgroWeb";
import Login from "./components/Login";

export default function App() {
  const [userName, setUserName] = useState(() => localStorage.getItem("userName"));

  useEffect(() => {
    if (userName) localStorage.setItem("userName", userName);
  }, [userName]);

  const handleLogin = ({ name }) => setUserName(name);
  const handleLogout = () => {
    localStorage.removeItem("userName");
    setUserName(null);
  };

  return userName ? (
    <ChatAgroWeb userName={userName} onLogout={handleLogout} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}
