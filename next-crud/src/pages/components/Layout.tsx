import Titulo from "./Titulo";
import type { ReactNode } from "react";


interface LayoutProps {
    titulo?: String;
    children: ReactNode;
}

export default function Layout({ titulo, children }: LayoutProps) {
    return (
        <div className={`flex flex-col w-2/3 bg-white text-gray-800 rounded-md`}>
            { titulo && <Titulo>{ titulo }</Titulo> }
            <div className="p-6">
                { children } 
            </div>
        </div>
    )
}