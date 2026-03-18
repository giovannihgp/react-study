import Layout from '../components/Layout';

export default function teste() {

    const titulo = <h1>Olá Mundo!</h1>;

    function subtitulo() {
        return <h2>{"esse é o framework do react".toUpperCase()}</h2>
    }
    return <>
        <Layout>
            {titulo}
            {subtitulo()}
            <p>
                {JSON.stringify({nome: 'Giovanni', idade: 23})}
            </p>   
        </Layout>
    </>
}