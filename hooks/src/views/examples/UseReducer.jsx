import React, { useReducer } from 'react'
import PageTitle from '../../components/layout/PageTitle'
import SectionTitle from '../../components/layout/SectionTitle'

const initialState = {
    number: 0,
    user: null,
    cart: []
}

function reducer(state, action) {
    switch(action.type) {
        case 'maisUm':
            return {...state, number: state.number + 1}
        case 'zerador':
            return {...state, number: 0}
        case 'menosUm':
            return {...state, number: state.number - 1}
        default:
            return state
    }
}

function getStatus(num) {
    switch (num) {
        case 0:
            return <span className="text red">Número Neutro</span>
        default:
            return num > 0 
            ? <span className="text red">Número Positivo</span>
            : <span className="text red">Número Negativo</span>
            
    }
}

const UseReducer = (props) => {
    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <div className="UseReducer">
            <PageTitle
                title="Hook UseReducer"
                subtitle="Uma outra forma de ter estado em componentes funcionais!"/>
            <SectionTitle title="Fazendo alterações em apenas um objeto"/>
            <div className="center">

                {getStatus(state.number)}

                <span className="text">{state.number}</span>
                <div>
                    <button className="btn" onClick={() => dispatch({type: 'maisUm'})}>+1</button>
                    <button className="btn" onClick={() => dispatch({type: 'zerador'})}>0</button>
                    <button className="btn" onClick={() => dispatch({type: 'menosUm'})}>-1</button>
                </div>
            </div>
        </div>
    )
}

export default UseReducer
