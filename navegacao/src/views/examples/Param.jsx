import React from "react";
import { useParams } from "react-router-dom";

export default (props) => {
    const { id } = useParams()
    return (
        <>
            <div className="Param">
                <h1>Param número #0{id}</h1>
            </div>
        </>
    );
}