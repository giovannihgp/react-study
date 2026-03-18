import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Grid from '../template/grid';
import Botao from "../template/iconButton";
import { addListItem, fetchList } from "../main/reducers";
import './listaForm.css';

export default function ListaForm() {
    const [description, setDescription] = useState("");
    const dispatch = useDispatch();

    const keyHandler = (e) => {
        if (e.key === 'Enter') {
            e.shiftKey ? handleSearch() : handleAdd();
        } else if (e.key === 'Escape') {
            handleClear();
        }
    };

    const handleAdd = () => {
        if (description.trim() !== "") {
            dispatch(addListItem(description));
            setDescription("");
        }
    };

    const handleSearch = () => {
        dispatch(fetchList(description));
    };

    const handleClear = () => {
        setDescription("");
        dispatch(fetchList(""));
    };

    return (
        <div role="form" className="listForm">
            <Grid cols="12 9 10">
                <input type="text" className="form-control" 
                    id="description" placeholder="Adicione uma tarefa"
                    onChange={(e) => setDescription(e.target.value)}
                    onKeyUp={keyHandler}
                    value={description}
                />
            </Grid>
            <Grid cols="12 3 2">
                <Botao style="primary" icon="plus"
                    onClick={handleAdd}
                />
                <Botao style="info" icon="search"
                    onClick={handleSearch}
                />
                <Botao style="default" icon="close"
                    onClick={handleClear}
                />
            </Grid>
        </div>
    );
}