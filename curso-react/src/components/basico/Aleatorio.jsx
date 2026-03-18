import React from "react";

export default (props) => {
    const {min , max} = props;
    
    const aleatorio = parseInt(Math.random() * (max - min)) + min;

    return (
        <>
            <p>
                Número Mímino: { min }
            </p>
            <p>
                Número Máximo: { max }
            </p>
            <p>
                Número Sortido: { aleatorio }
            </p>
        </>
    );
}