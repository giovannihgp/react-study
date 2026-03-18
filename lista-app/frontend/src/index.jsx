import React from "react";
import { createRoot } from "react-dom/client";
import App from './main/app';

import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import listaReducer from './main/reducers';

const store = configureStore({
    reducer: {
        lista: listaReducer,
    },
});

const root = createRoot(document.getElementById("app"));

root.render(
    <Provider store={store}>
        <App />
    </Provider>
);