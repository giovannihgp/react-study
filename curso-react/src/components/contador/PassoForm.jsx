import React from "react";

export default props => {

    return (
        <>
            <input 
                type="number" 
                value={props.passoNum} 
                onChange={e => props.setPasso(+e.target.value)} 
            />
        </>
    );
}