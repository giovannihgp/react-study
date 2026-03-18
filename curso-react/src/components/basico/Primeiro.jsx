import React from "react";

export default function Primeiro() {

    const hello = 'Olá';
    const world = 'Mundo';
    const ponto = '!!!';

    return ( 
        <div>
            <h1 className="salve">{ hello } { world }{ ponto }</h1>
        </div>
    );
    
}