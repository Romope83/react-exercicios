import React, { useState } from "react";

function CaixaDeTexto() {
  const [texto, setTexto] = useState("");

  const handleChange = (e) => {
    setTexto(e.target.value);
  };

  return (
    <div>
      <h1>03. Campo de Texto com Feedback</h1>
      <input
        type="text"
        placeholder="Digite algo..."
        value={texto}
        onChange={handleChange}
        style={{ padding: "10px", fontSize: "16px", width: "300px" }}
      />
      <p>Você digitou: <strong>{texto}</strong></p>
    </div>
  );
}

export default CaixaDeTexto;
