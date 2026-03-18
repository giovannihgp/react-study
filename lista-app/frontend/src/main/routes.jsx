import React from "react";
import { Routes, Route, Navigate } from 'react-router-dom';

import Lista from "../lista/lista";
import About from "../about/about";

export default function AppRoutes() {
    return (    
        <Routes>
            <Route path="/listas" element={<Lista />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/listas" />} />
        </Routes>
    );
}