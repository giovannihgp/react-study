import React, { useEffect, useState } from 'react'
import PageTitle from '../../components/layout/PageTitle'
import SectionTitle from '../../components/layout/SectionTitle'

function calcFatorial(num) {
    const n = parseInt(num)
    if(n < 0) return -1
    if(n === 0) return 1
    return calcFatorial(n -1) * n
}

const UseEffect = (props) => {
    const [number, setNumber] = useState(1)
    const [fatorial, setFatorial] = useState(1)

    useEffect(function() {
        setFatorial(calcFatorial(number))
    }, [number])

    return (
        <div className="UseEffect">
            <PageTitle
                title="Hook UseEffect"
                subtitle="Permite executar efeitos colaterais em componentes funcionais!"
            />
            <SectionTitle title="Fatorial"/>
            <div className="center">
                <span className="text red">{fatorial}</span>
                <input type="number" className="input" value={number} onChange={e => setNumber(e.target.value)}/>
            </div>
            <SectionTitle title="Fatorial Status"/>
            <div className="">
                <br />
                <span className="text">Numero: </span>
                <span className="text red">{ number % 2 === 0 ? 'Par' : 'Ímpar' }</span>
            </div>
            <div className="">
                <span className="text">Fatorial: </span>
                <span className="text red">{ fatorial % 2 === 0 ? 'Par' : 'Ímpar' }</span>
            </div>
        </div>
    )
}

export default UseEffect
