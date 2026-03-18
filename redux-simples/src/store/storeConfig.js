import { createStore, combineReducers } from 'redux';
import numerosReducer from './reducers/numeros'

const reducers = combineReducers({
    numeros: numerosReducer,
    nomes: function(state, action) {
        console.log(state, ' ', action)
        return [
            'Anna',
            'Maria',
            'Ariel'
        ]
    }
})

function storeConfig() {
    return createStore(reducers)
}

export default storeConfig;