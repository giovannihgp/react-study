import React from "react";
import '../../css/Content.css';
import { Routes, Route } from "react-router-dom";

import Home from '../../views/examples/Home'
import About from '../../views/examples/About'
import Param from "../../views/examples/Param";
import Erro from "../../views/examples/Erro";

export default (props) => {
    return (
        <>
            <main className="Content">
                    <Routes>
                        <Route path="/about" element={<About />} />
                        <Route path="/param/:id" element={<Param />} />
                        <Route path="/param" element={<Param />} />
                        <Route path="/" element={<Home />} />
                        <Route path="*" element={<Erro />} />
                    </Routes>
            </main>
        </>
    );
}