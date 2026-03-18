import React from "react";
import { Link } from "react-router-dom";

export default function Manu() {
    return (
        <nav className="navbar navbar-inverse bg-inverse">
            <div className="container">
                <div className="navbar-header">
                    <a href="#" className="navbar-brand">
                        <i className="fa fa-calendar-check-o"></i> ListaApp
                    </a>
                </div>

                <div id="navbar" className="navbar-collapse collapse">
                    <ul className="nav navbar-nav">
                        <li><Link to="/listas">Tarefas</Link></li>
                        <li><Link to="/about">Sobre</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}