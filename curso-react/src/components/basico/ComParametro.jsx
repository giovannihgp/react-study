import react from "react";

export default function ComParametro(props) {

    const resultado = props.segundo >= 6 ? 'Aprovado' : 'Reprovado';

    return (
        <>
            <h2>{ props.titulo }</h2>
            <h3>Aluno: { props.primeiro }</h3>
            <h3>Nota: { props.segundo }</h3>
            <h3>Status: { resultado }</h3>
        </>
    );
}