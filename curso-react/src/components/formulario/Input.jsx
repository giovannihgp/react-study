import React, { useState } from "react";

export default props => {
    const [valor, setValor] = useState('Deu bom');

    function clicouMudou(e) {
        setValor(e.target.value);
    }
    return (
        <>
            <div>
                <input value={valor} onChange={clicouMudou}/>
                <br />
                <br />
                <input value={valor} readOnly/>
                <br />
                <br />
                <input value={undefined} />
            </div>
        </>
    );
}