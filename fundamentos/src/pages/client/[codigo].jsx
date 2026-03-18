import Layout from '../../components/Layout'
import { useRouter } from 'next/router'

export default function ClienteProCodigo() {
    const router = useRouter()

    return (
        <Layout>
            <h1>Navegação Dinâmica</h1>
            <span>Código = { router.query.codigo }</span>
        </Layout>
    )
}