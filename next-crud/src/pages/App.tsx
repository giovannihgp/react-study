"use client"

import Layout from "./components/Layout";
import Tabela from "./components/Tabela";
import Cliente from "../core/Cliente";
import Botao from "./components/Botao";
import Formulario from "./components/Formulario";
import { useState } from "react";

export default function Index() {

    const [cliente, setCliente] = useState<Cliente>(Cliente.vazio())
    const [visivel, setVisivel] = useState<'tabela' | 'form'>('tabela')

    const clientes = [
        new Cliente('Anna', 17, '1'),
        new Cliente('Ariel', 27, '2'),
        new Cliente('Maria', 33, '3'),
        new Cliente('Lucia', 23, '4'),
    ]

    function clienteSelecionado(cliente: Cliente) {
        setCliente(cliente)
        setVisivel('form')
    }

    function clienteExcluido(cliente: Cliente) {

    }

    function novoCliente() {
        setCliente(Cliente.vazio())
        setVisivel('form')
    }
    
    function salvarCliente(cliente: Cliente) {
        setVisivel('tabela')
    }

    return (

        <div className={`flex justify-center items-center h-screen text-white
            bg-gradient-to-r from-[#6FB1FC] via-[#4364F7] to-[#0052D4]
        `}>
            <Layout titulo="Cadastro Simples">
                {visivel === 'tabela' ? (
                    <>
                        <div className="mb-4 flex justify-end">
                            <Botao cor="blue" onClick={novoCliente}>Novo Cliente</Botao>
                        </div>
                        <Tabela clientes={clientes} 
                            clienteSelecionado={clienteSelecionado} clienteExcluido={clienteExcluido} >
                        </Tabela>
                    </>    
                ) : (
                    <Formulario cliente={cliente} cancelado={() => setVisivel('tabela')}
                        clienteMudou={salvarCliente} />
                )}
            </Layout>
        </div>
    )
}