import Layout from '../components/Layout'
import styles from '../styles/test.module.css'

export default function estilo() {
    return (
        <>
            <Layout>
                <div className={styles.colorido}>
                    <h1>Olá Mundo!</h1>
                </div>
            </Layout>
        </>
    )
}