import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import OptionSelector from "./components/OptionSelector";
import ChatBox from "./components/ChatBox";
import Dashboard from "./components/Dashboard";
import { chatConcepts, chatBudget, getCompanies } from "./api";

function App() {
  const [mode, setMode] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [userName, setUserName] = useState(""); // nombre del usuario
  const [loading, setLoading] = useState(false);

  // Función para obtener compañías con reintentos
  const fetchCompanies = async (attempt = 1) => {
    setLoading(true);
    try {
      const res = await getCompanies();
      if (!res.data || res.data.length === 0) {
        if (attempt < 3) {
          console.log(`Retrying fetchCompanies, attempt ${attempt + 1}`);
          return fetchCompanies(attempt + 1);
        }
      } else {
        setCompanies(res.data.companies || res.data);
      }
    } catch (err) {
      console.error("Error fetching companies:", err);
      if (attempt < 3) return fetchCompanies(attempt + 1);
    } finally {
      setLoading(false);
    }
  };

  // Función para guardar el nombre del usuario y generar conversationId si no existe
  const handleUserName = (name) => {
    setUserName(name);
    if (!conversationId) setConversationId(uuidv4());
  };

  // Función para regresar al menú principal
  const goBack = () => {
    setMode(null);
  };

  // Manejo de selección de opción
  const handleOptionSelect = async (option) => {
    setMode(option);
    if (option === "companies") {
      await fetchCompanies();
    }
  };

  // Función para enviar mensajes al backend
  const sendMessage = async (message) => {
    if (!userName) return alert("Please, set your name");

    const payload = {
      query: message,
      userName,
      conversationId,
      responseLevel: "breve",
    };

    try {
      if (mode === "concepts") {
        const res = await chatConcepts(payload);
        setConversationId(res.data.conversationId || conversationId);
        return res.data.answer;
      }
      if (mode === "budget") {
        const res = await chatBudget(payload);
        setConversationId(res.data.conversationId || conversationId);
        return res.data.answer;
      }
    } catch (err) {
      console.error(err);
      return "An error occurred while processing your message.";
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "30px", gap: "50px" }}>
      {!mode && <OptionSelector onSelect={handleOptionSelect} />}
      
      {mode === "companies" && (
        <Dashboard
          companies={companies}
          goBack={goBack}
          fetchCompanies={fetchCompanies} // para el botón Reload dentro de Dashboard
          loading={loading}
        />
      )}

      {(mode === "concepts" || mode === "budget") && (
        <ChatBox
          sendMessage={sendMessage}
          userName={userName}
          handleUserName={handleUserName}
          selectedOption={mode}
          goBack={goBack}
        />
      )}
    </div>
  );
}

export default App;
