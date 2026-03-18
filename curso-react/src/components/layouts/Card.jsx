import React from "react";
import '../layouts/card.css';

export default props => {
    const styleColor = {
        backgroundColor: props.color || '#00F',
        borderColor: props.color || '#00F',
    }
    return (
        <>
            <div className="body" style={ styleColor }>
                <div className="header">
                    <h1>{ props.titulo }</h1>
                </div>
                <div className="conteudo">
                    <p>{ props.children }</p>
                </div>
            </div>
        </>
    );
}