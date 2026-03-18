import React from "react";

export const data = {
    number: 100,
    text: 'Contexto com API!!!'
}

const DataContext = React.createContext(data)

export default DataContext