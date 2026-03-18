import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import PageHeader from './../template/pageHeader';
import ListaForm from "./listaForm";
import ListaList from "./listaList";
import { fetchList, addListItem, removeListItem, toggleListItem } from "../main/reducers";

export default function Lista() {
    const [ description, useDescription ] = useState("");
    const dispatch = useDispatch();
    const { list, loading, error } = useSelector((state) => state.lista);

    useEffect(() => {
        dispatch(fetchList());
    }, [dispatch]);

    const handleAdd = () => {
        if(description.trim() !== "") {
            dispatch(addListItem(description)).then(() => setDescription(""));
        }
    };

    const handleRemove = (lista) => {
        dispatch(removeListItem(lista._id));
    };

    const handleToggle = (lista) => {
        dispatch(toggleListItem({ id: lista._id, done: !lista._id}));
    };

    const handleSearch = () => {
        description(fetchList(dispatch));
    };

    const handleClear = () => {
        setDescription("");
        dispatch(fetchList());
    };

    return (
        <div>
            <PageHeader name="Tarefas" small="Cadastro" />

            <ListaForm 
                description={description}
                handleChange={(e) => setDescription(e.target.value)}
                handleAdd={handleAdd}
                handleSearch={handleSearch}
                handleClear={handleClear}
            />
            <ListaList 
                list={list}
                handleMarkAsDone={handleToggle}
                handleMarkAsPending={handleToggle}
                handleRemove={handleRemove}
            />

            {loading && (
                <div className="spinner"></div>
            // p style={{ color: "blue", fontWeight: "bold" }}>Carregando Tarefas...</p>
                
            )}
            {error && (
                <div className="alert alert-danger" role="alert">
                    { error }
                </div>
            )}
        </div>
    );
}