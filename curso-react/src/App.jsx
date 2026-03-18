import React from "react";
import './App.css';

import Saldacao from './components/basico/Primeiro';
import ComParametro from './components/basico/ComParametro';
import Fragmento from './components/basico/Fragmento';
import Aleatorio from "./components/basico/Aleatorio";
import Card from "./components/layouts/Card";
import Familia from "./components/basico/Familia";
import FamiliaMembro from "./components/basico/FamiliaMembro";
import ListaAlunos from "./components/repeticao/ListaAlunos";
import Tabela from "./components/layouts/Tabela";
import ParOuImpar from "./components/condicional/ParOuImpar";
import Usuario from "./components/condicional/Usuario";
import DiretaPai from "./components/comunicacao/DiretaPai";
import IndiretaFilho from "./components/comunicacao/IndiretaFilho";
import IndiretaPai from "./components/comunicacao/IndiretaPai";
import Input from "./components/formulario/Input";
import Contador from "./components/contador/Contador";
import Mega from "./components/mega/Mega";

export default () => (
    <>

        <div className="App">
            <div className="Cards">

                <Card titulo="Mega Número Sorteio" color="#6D4C41"> 
                    <Mega />         
                </Card>

                <Card titulo="Contador" color="#CDDC39"> 
                    <Contador numeroComeco={1}/>
                </Card>

                <Card titulo="Formulario Input" color="#FF6D00"> 
                    <Input></Input>
                </Card>

                <Card titulo="Indireta Familia" color="#AA00FF"> 
                    <IndiretaPai>
                        <IndiretaFilho />
                    </IndiretaPai>
                </Card>

                <Card titulo="Direta Familia"> 
                    <DiretaPai></DiretaPai>
                </Card>

                <Card titulo="Login Usúario" color="#00897B">
                    <Usuario usuario={{ nome: 'Giovanni' }} />
                    <br />
                    <Usuario usuario={{ nome: 'Henrique' }} />
                    <br />
                    <Usuario />
                </Card>
                <Card titulo="Par Ou Impar" color="#F50057">
                    <ParOuImpar numero={1001}>
                    </ParOuImpar>
                </Card>
                <Card titulo="Lista Frutas" color="#ffcc5c">
                    <Tabela>
                    </Tabela>
                </Card>
                
                <Card titulo="Lista Repetição" color="#622569">
                    <ListaAlunos>
                    </ListaAlunos>
                </Card>

                <Card titulo="Familia" color="#034f84">
                    <Familia sobrenome="Oliveira">
                        <FamiliaMembro nome="João" />
                        <FamiliaMembro nome="Maria"/>
                        <FamiliaMembro nome="Anna" />
                    </Familia>
                </Card>

                <Card titulo="Número aleatório" color="#82b74b">
                    <Aleatorio min={1} max={100}/>
                </Card>

                <Card titulo="Fragmento" color="#587e76">
                    <Fragmento/>
                </Card>

                <Card titulo="Com Parametro" color="rgba(67, 253, 253, 1)">
                    <ComParametro
                        titulo="Notas Alunos"
                        primeiro="Giovanni"
                        segundo={8.9}
                    />
                </Card>

                <Card titulo="Saudação" color="#d64161">
                    <Saldacao></Saldacao>
                </Card>
            </div>
        </div>        
    </>
);