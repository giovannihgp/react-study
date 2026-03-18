interface BotaoProps {
    cor?: 'green' | 'blue' | 'gray'
    className?: string
    children?: any
    onClick?: () => void
}

const cores: Record<string, string> = {
    green: 'from-emerald-400 to-emerald-500',
    blue: 'from-indigo-500 to-indigo-700',
    gray: 'from-slate-500 to-slate-700',
}

export default function Botao(props: BotaoProps) {
    const cor = props.cor ?? 'gray'
    return (
        <button onClick={props.onClick} className={`bg-gradient-to-r ${cores[cor]}
            text-white px-4 py-2 rounded-md ${props.className ?? "" }
        `}>
            { props.children }
        </button>
    )
}