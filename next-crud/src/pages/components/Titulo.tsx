import type { ReactNode } from "react";


export default function Titulo({ children }: { children: ReactNode }) {
    return (
        <div className={`flex flex-col justify-center`}>
            <h1 className={`px-7 py-2 text-2xl`}>
                { children }
            </h1>
            <hr className={`border-2 border-pink-900`}/>
        </div>
    )
}