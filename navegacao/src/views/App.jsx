import React from "react";
import '../css/App.css';

import Menu from '../components/layouts/Menu';
import Content from '../components/layouts/Content';

export default (props) => {
    return (
        <>
            <div className="App">
                <Menu />
                <Content />
            </div>
        </>
    );
}