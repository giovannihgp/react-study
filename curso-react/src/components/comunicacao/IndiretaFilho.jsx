import React from "react";

export default (props) => {

    const cb = props.quandoClicar;
    const gerarIdade = () => parseInt(Math.random() * (20)) + 10

    return (
        <>
            <div>
                Filho
                <br/>
            </div>
            <button onClick={_ => cb('José', gerarIdade(), false)}>
                Informação Give
            </button>
        </>
    );
}