import { useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/integracao.module.css'

export default function integrcao() {
    const [codigo, setCodigo] = useState(1)
    const [cliente, setCliente] = useState({})

    function obterInfo() {
        fetch(`http://localhost:3000/api/clients/${codigo}`)
            .then(resp => resp.json())
            .then(dados => setCliente(dados))
    }


    return (

        <Layout>
            <div className={styles.center}>
                <div>
                    <input type="number" value={codigo} className={styles.input}
                         onChange={e => setCodigo(e.target.value)} />
                </div>
                <button onClick={obterInfo} className={styles.btn} >Obter Informações</button>
                <ul>
                    <li className={styles.text}>ID: {cliente.id}</li>
                    <li className={styles.text}>Nome: {cliente.nome}</li>
                    <li className={styles.text}>Idade: {cliente.idade}</li>
                </ul>
            </div>
        </Layout>
    )
}