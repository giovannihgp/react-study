import React from "react";
import '../../css/Menu.css';
import { Link } from 'react-router-dom'

import Home from '../../views/examples/Home'
import About from '../../views/examples/About'

export default (props) => {
    return (
        <>
            <aside className="Menu">
                <nav>
                    <ul>
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/about">Sobre</Link>
                        </li>
                        <li>
                            <Link to="/param/1">Param #01</Link>
                        </li>
                        <li>
                            <Link to="/param/2">Param #02</Link>
                        </li>
                        <li>
                            <Link to="/ola">Algo</Link>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    );
}