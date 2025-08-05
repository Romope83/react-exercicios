import './App.css';
import CartaoPerfil from './components/Exercicios/CartaoPerfil';
import CaixaDeTexto from './components/Exercicios/InputControlado';
import ToggleButton from './components/Exercicios/ToggleButton';
import ListaDeFrutas from './components/Exercicios/AdicionarFruta';


function App() {
  return (
    <div className="App">
      <CartaoPerfil />
      <ToggleButton/>
      <CaixaDeTexto/>
      <ListaDeFrutas/>
    </div>
  );
}

export default App;
