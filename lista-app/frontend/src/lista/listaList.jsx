import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Botao from "../template/iconButton";
import { toggleListItem, removeListItem } from "../main/reducers";

export default function ListaList() {
    const list = useSelector((state) => state.lista.list);
    const dispatch = useDispatch();

    const renderRows = () => {
        const items = list || [];
        return items.map((lista) => (
            <tr key={lista._id}>
                <td className={lista.done ? "markedAsDone" : ""}>
                    { lista.description }
                </td>
                <td>
                    <Botao 
                        style="success"
                        icon="check"
                        hide={lista.done}
                        onClick={() => dispatch(toggleListItem({ id: lista._id, done: true }))}
                    />
                    <Botao 
                        style="warning"
                        icon="undo"
                        hide={!lista.done}
                        onClick={() => dispatch(toggleListItem({ id: lista._id, done: false }))}
                    />
                    <Botao 
                        style="danger"
                        icon="trash-o"
                        hide={!lista.done}
                        onClick={() => dispatch(removeListItem(lista._id))}
                    />
                </td>
            </tr>
        ));
    };

    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Descrição</th>
                    <th className="tableActions">Ações</th>
                </tr>
            </thead>
            <tbody>{ renderRows() }</tbody>
        </table>
    );
}