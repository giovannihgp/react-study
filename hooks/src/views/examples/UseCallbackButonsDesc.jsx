import React from "react";

function ButtonsDec(props) {

    return (
        <>
            <div>
                <button className="btn" onClick={() => props.dec(9)}>-9</button>
                <button className="btn" onClick={() => props.dec(27)}>-27</button>
                <button className="btn" onClick={() => props.dec(81)}>-81</button>
            </div>
        </>
    );
}
export default React.memo(ButtonsDec);