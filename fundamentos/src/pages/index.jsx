import Link from 'next/link';
import Cabecalho from '../components/Cabecalho';
import Navegador from '../components/Navegador';

export default function Inicio() {
    return <>
        <Cabecalho title="Estou usando Next.js framework do React"/>
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap'
        }}> 
            <Navegador texto="JSX" cor="#E53935" destino="/Jsx"/>
            <Navegador texto="Incio" cor="#1E88E5" destino="/test"/>
            <Navegador texto='Cliente' cor="#43A047" destino="/client/codigo" />
            <Navegador texto='Estados' cor="#8E24AA" destino="/estado" />
            <Navegador texto='Integração' cor="#FDD835" destino="/integracao" />
            <Navegador texto='Estatico' cor="#DD2C00" destino="/estatico" />
        </div>
    </>
}