import { createContext } from 'react';
import { useState } from 'react';
import { konyvLista } from '../adat';

export const KosarContext=createContext("")

export const KosarProvider=({children})=>{
    const [kosarLista, setKosarLista]=useState([])
    function kosarba(adat){
        const sl=[...kosarLista]
        sl.push(konyvLista[adat])
        setKosarLista([...sl])
        console.log(kosarLista)
    }
    return <KosarContext.Provider value={{kosarLista, konyvLista, kosarba}}>
        {children}
    </KosarContext.Provider>
}