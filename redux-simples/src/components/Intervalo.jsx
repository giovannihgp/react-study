import React from "react";
import '../styles/Intervalo.css';
import Card from "./Card";
import { connect } from "react-redux";
import { alterarNumeroMinimo, alterarNumeroMaximo } from '../store/actions/numeros';

function Intervalo(props) {
    const { min, max } = props;

    return (
        <Card title="Intervalo de Números" red>
            <div className="Intervalo">
                <span>
                    <strong>Mínino:</strong>
                    <input type="number" value={min} 
                        onChange={e => props.alterarMin(+e.target.value)} 
                    />
                </span>
                <span>
                    <strong>Máximo:</strong>
                    <input type="number" value={max} 
                        onChange={e => props.alterarMax(+e.target.value)} 
                    />
                </span>
            </div>
        </Card>
    );
}

function mapStateToProps(state) {
    return {
        min: state.numeros.min,
        max: state.numeros.max,
    };
}

function mapDispatchToProp(dispatch) {
    return {
        alterarMin(novoNumero) {
            const action = alterarNumeroMinimo(novoNumero);
            dispatch(action);
        },
        alterarMax(novoNumero) {
            const action = alterarNumeroMaximo(novoNumero);
            dispatch(action);
        },
    };
}

export default connect(mapStateToProps, mapDispatchToProp) (Intervalo);