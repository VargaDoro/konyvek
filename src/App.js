import './App.css';
import { useState } from 'react'
import Konyvek from './components/Konyvek';
import {konyvLista} from './adat';
import Kosar from './components/Kosar';

function App() {
  const [kosarLista, setKosarLista]=useState([])
  function kosarba(adat){
    const sl=[...kosarLista]
    sl.push(konyvLista[adat])
    setKosarLista([...sl])
    //kosarLista.push(konyvLista[adat])
    console.log(kosarLista)
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>könyvek</h1>
      </header>
      <section className="kosar">
        <Kosar lista={kosarLista}/>
      </section>
      <article>
        <Konyvek konyvLista={konyvLista} kosarbafv={kosarba}/>
      </article>
    </div>
  );
}

export default App;
