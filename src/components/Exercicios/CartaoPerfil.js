import React, { useState } from 'react';

function CartaoPerfil()
{
  const [curtida, setCurtida] = useState(0);

  const incrementar = () => {
    setCurtida(curtida + 1);
  };

    return (
        <div>
            <h1>01. Cartão de Perfil com Curtidas</h1>
            <h3>Ronaldo Moreira</h3>
            <h5>Quero meu diploma...só isso xD</h5>
            <button onClick={incrementar}>Curtir({curtida})</button>
        </div>
    )

    
}

export default CartaoPerfil;