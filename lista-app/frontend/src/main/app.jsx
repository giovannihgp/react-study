import 'modules/bootstrap/dist/css/bootstrap.min.css'
import 'modules/font-awesome/css/font-awesome.min.css'
import '../template/custom.css'

import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import Menu from '../template/menu';
import AppRoutes from './routes';


export default function App() {
    return (
        <BrowserRouter>
            <div className="container">
                <Menu />
                <AppRoutes />
            </div>
        </BrowserRouter>
    );
}