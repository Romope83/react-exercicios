import React, { useState } from "react";

function Toggle() {
  const [ligado, setLigado] = useState(false);

  const alternar = () => {
    setLigado(!ligado);
  };

  const estado = ligado ? "ON" : "OFF";
  const cor = ligado ? "green" : "red";

  return (
    <div>
      <h1>02. Botão Toggle (ON/OFF)</h1>
      <button onClick={alternar} style={{ backgroundColor: cor, color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" }}>
        {estado}
      </button>
    </div>
  );
}

export default Toggle;
