import React from 'react'
import PageTitle from '../../components/layout/PageTitle'
import SectionTitle from '../../components/layout/SectionTitle'
import { useCounter } from '../../hooks/useCounter'

const UseRef = (props) => {

    const [count, inc, dec] = useCounter(10)

    return (
        <div className="UseCustom">
            <PageTitle
                title="Seu Hook"
                subtitle="Vamos aprender como criar o nosso próprio Hook!"
            />
            <SectionTitle title="Meu hook custom"/>
            <div className="center">
                <span className="text red">{ count }</span>
                <div>
                    <button className="btn"
                        onClick={() => inc(count)}>+1
                    </button>
                    <button className="btn"
                        onClick={() => dec(count)}>-1
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UseRef
