import React, { useState } from "react";

export default (props) => {
    
    function gerarNumDiferente(min, max, array) {
        const aleatorio = parseInt(Math.random() * (max  + 1 - min)) + min;
        return array.includes(aleatorio) ? gerarNumDiferente(min, max, array) : aleatorio;
    }

    function gerarNum(qtde) {
        const numeros = Array(qtde).fill(0).reduce((nums) => {
            const novoNum = gerarNumDiferente(1, 60, nums);
            return [ ...nums, novoNum ];
        }, []).sort((n1, n2) => n1 - n2);

        return numeros;
    }

    const qtde = props.qtde || 6;
    const numInicio = Array(qtde).fill(0);
    const [numeros, setNumeros] = useState(numInicio);

    return (
        <>
            <h2>{ numeros.join(' - ') }</h2>
            <button onClick={_ => setNumeros(gerarNum(qtde))}>Gerar Números</button>
        </>
    );
}