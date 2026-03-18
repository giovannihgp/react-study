import React from "react";

function Buttons(props) {
    return (
        <>
            <div>
                <button className="btn" onClick={() => props.inc(9)}>+9</button>
                <button className="btn" onClick={() => props.inc(27)}>+27</button>
                <button className="btn" onClick={() => props.inc(81)}>+81</button>
            </div>
        </>
    );
}

export default React.memo(Buttons);