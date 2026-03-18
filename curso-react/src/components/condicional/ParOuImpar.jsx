import React from "react";

export default function ParOuImpar(props) {

    const isPar = props.numero % 2 === 0
    return (
        <>
            { isPar ? <span>É Par</span> : <span>É Ímpar</span> }
        </>
    )
}
{/**
let feed = "";
    if(props.numero % 2 === 0) {
        feed = "É Par o número!";
    } else {
        feed = "É Impar o número!";
    }
    return (
        <>
            { feed }
        </>
    );     
*/}