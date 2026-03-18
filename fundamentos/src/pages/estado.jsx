import { useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/estado.module.css'

export default function Estado() {
    const [numero, setNumero] = useState(0) 

    function inc() {
        setNumero(numero + 1)
    }
    function dec() {
        setNumero(numero - 1)
    }

    return (
        <Layout>
            <div className={styles.center}>
                <span className={`${styles.text} ${styles.red}`}>{ numero }</span>
                <div>
                    <button className={styles.btn} onClick={inc}>+1</button>
                    <button className={styles.btn} onClick={dec}>-1</button>
                </div>
            </div>
        </Layout>
    )
}