import './App.css';
import Konyvek from './components/Konyvek';
import {konyvLista} from './adat';

function App() {
  function kosarba(adat){
    console.log(adat)
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>könyvek</h1>
      </header>
      <article>
        <Konyvek konyvLista={konyvLista} kosarbafv={kosarba}/>
      </article>
    </div>
  );
}

export default App;
