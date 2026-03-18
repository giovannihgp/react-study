import React, { useCallback, useState } from 'react'
import PageTitle from '../../components/layout/PageTitle'
import SectionTitle from '../../components/layout/SectionTitle'
import UseCallbackButons from './UseCallbackButons'
import UseCallbackButonsDesc from './UseCallbackButonsDesc'

const UseCallback = (props) => {
    const [count, setCount] = useState(0)

    const inc = useCallback(function (delta) {
        setCount(curr => curr + delta)
    }, [setCount])

    function dec(delta) {
        setCount(count - delta)
    }

    return (
        <div className="UseCallback">
            <PageTitle
                title="Hook UseCallback"
                subtitle="Retorna uma função memoizada!"
            />
            <SectionTitle title="Somador fragmentado"/>
            <div className="center">
                <span className="text red">{count}</span>
            </div>
            <div className='center'>
                <UseCallbackButons inc={inc}/>
            </div>
            <dic className="center">
                <UseCallbackButonsDesc dec={dec}/>
            </dic>
        </div>
    )
}

export default React.memo(UseCallback)
