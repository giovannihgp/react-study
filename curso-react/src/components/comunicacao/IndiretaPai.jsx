import React, { useState } from "react";
import IndiretaFilho from "./IndiretaFilho";

export default props => {
    const [nome, modNome] = useState('?');
    const [idade, modIdade] = useState(0);
    const [calvo, modCalvo] = useState(false);

    function fornecerInfo(nome, idade, calvo) {
        modNome(nome) 
        modIdade(idade)
        modCalvo(calvo)
    }

    return (
        <>
            <div>
                <span>{ nome } </span>
                
                <span>{ idade } </span>
               
                <span>{ calvo ? 'Verdadeiro' : 'Falso' }</span>
            </div>
            <IndiretaFilho quandoClicar={fornecerInfo}></IndiretaFilho>
        </>
    );
}