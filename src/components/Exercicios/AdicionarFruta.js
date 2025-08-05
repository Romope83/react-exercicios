import React, { useState } from "react";

function ListaDeFrutas() {
  const frutasDisponiveis = [
    "Maçã",
    "Banana",
    "Laranja",
    "Uva",
    "Manga",
    "Melancia",
    "Pera",
    "Abacaxi",
    "Kiwi",
    "Morango"
  ];

  const [frutas, setFrutas] = useState([]);

  const adicionarFruta = () => {
    // Filtra frutas que ainda não foram adicionadas
    const frutasRestantes = frutasDisponiveis.filter((f) => !frutas.includes(f));

    if (frutasRestantes.length === 0) return; // Nenhuma fruta restante

    const frutaAleatoria = frutasRestantes[Math.floor(Math.random() * frutasRestantes.length)];
    setFrutas([...frutas, frutaAleatoria]);
  };

  const feiraAcabou = frutas.length === frutasDisponiveis.length;

  return (
    <div>
      <h1>04. Lista de Frutas</h1>

      <ul>
        {frutas.map((fruta, index) => (
          <li key={index}>{fruta}</li>
        ))}
      </ul>

      <button
        onClick={adicionarFruta}
        disabled={feiraAcabou}
        style={{
          marginTop: "10px",
          padding: "8px 16px",
          cursor: feiraAcabou ? "not-allowed" : "pointer"
        }}
      >
        Adicionar Fruta
      </button>

      {feiraAcabou && (
        <p style={{ marginTop: "10px", fontWeight: "bold", color: "green" }}>
          🧺 A feira acabou!
        </p>
      )}
    </div>
  );
}

export default ListaDeFrutas;
