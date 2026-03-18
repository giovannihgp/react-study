import React from "react";
import '../layouts/tabela.css';
import produtos from '../../data/frutas';

export default props => {

    function getLinhas() {

        return produtos.map(produto => {
            return (
                <tr>
                    <td>{ produto.id }</td>
                    <td>{ produto.fruta }</td>
                    <td>R$: { produto.preco.toFixed(2).replace('.', ',') }</td>
                </tr>
            )
        })
    }

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Produto</th>
                        <th>Preço (R$)</th>
                    </tr>
                </thead>
                <tbody>
                    { getLinhas() }
                </tbody>
            </table>
        </>
    );
}