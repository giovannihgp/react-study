import React, { Component } from "react";

import Display from "./Display";
import Botoes from "./Botoes";
import PassoForm from "./PassoForm";

export default class Contador extends Component {

    state = {
        numero: this.props.numeroComeco || 0,
        passoNum: this.props.numeroInic || 1
    };
    inc = () => {
        this.setState({ numero: this.state.numero + this.state.passoNum })
    }
    desc = () => {
        this.setState({
            numero: this.state.numero - this.state.passoNum
        })
    }
    setPasso = (novoPasso) => {
        this.setState({
            passoNum: novoPasso,
        })
    }
    render() {
        return (
            <>
                <Display numero={ this.state.numero }/>
                <PassoForm passoNum={ this.state.passoNum } setPasso={ this.setPasso } />
                <br />
                <br />
                <Botoes onInc={this.inc} onDec={this.desc}/>
            </>
        );
    }
}
