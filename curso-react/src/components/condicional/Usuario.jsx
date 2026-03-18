import React from "react";
import If, {Else} from './If';

export default props => {
    const usuario = props.usuario || {}
    return (
        <>
            <If test={ usuario && usuario.nome }>
                Bem vindo <strong>{ usuario.nome }</strong>!
                <Else>
                    Bem vindo <strong>Parceiro</strong>!
                </Else>
            </If>
        </>
    );
}