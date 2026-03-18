import Container from "../components/container";
import Card from "../components/card";
import type { Marca } from "../types/marca";
import type { Modelo } from "../types/modelo";
import { useEffect, useState } from "react";
import { getModelos } from "../api/modelos";
import { getMarcas } from "../api/marcas";
import { useTheme } from "../contexts/ThemeContext";
import { Cog, Shield, DoorClosed, List, Car, Tag, Grid3X3, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageHome() {
    const { dark } = useTheme();

    const [marcas, setMarcas] = useState<Marca[]>([]);
    const [modelos, setModelos] = useState<Modelo[]>([]);

    useEffect(() => {
        getModelos().then(setModelos).catch(console.error);
        getMarcas().then(setMarcas).catch(console.error);
    }, []);

    return (
        <div className="min-h-screen mt-25 w-full">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-row items-center mb-9">
                    <div className="grow py-3 rounded-lg flex items-center justify-center transition-all">
                        <div className={`w-20 h-20 flex items-center justify-center rounded-lg transition-all
                            ${dark ? "bg-violet-600/20" : "bg-indigo-500/20"}`}
                        >
                            <Car className={`w-10 h-10 transition-all ${dark ? "text-purple-600" : "text-indigo-600"}`}/>
                        </div>
                    </div>
                    <div className="text-left grow-20 mb-2">
                        <p className="text-2xl font-bold">Gestão de Veículos.</p>
                        <p className="text-gray-500 font-semibold">Explore e gerencie nossa base de marcas e modelos de veículos.</p>
                    </div>
                </div>
                <Container>
                    <Card 
                        className={`mt-14 mb-5 p-10 max-w-4xl mx-auto shadow-xl rounded-3xl border backdrop-blur-sm ${
                            dark 
                                ? "bg-zinc-700/50 border-neutral-500"
                                : "border-gray-100 bg-white/80"
                        }`}
                    >
                        <p className="font-bold text-lg mb-4 text-center">Gerencie marcas e modelos com facilidade</p>
                        <p className="leading-relaxed">O <span className={`font-semibold ${dark ? "text-violet-500" : "text-indigo-600"}`}>AutoHub</span> é um sistema desenvolvido para organizar e gerenciar <span className="font-semibold">marcas</span> e <span className="font-semibold">modelos</span> de veículos de forma simples e eficiente.</p>
                        <p className="leading-relaxed my-1.5">Com uma interface intuitiva, é possível cadastrar, consultar e visualizar registros de maneira rápida, mantendo as informações estruturadas e acessíveis para futuras expansões do sistema.</p>
                        <p className="leading-relaxed">Projetado para evoluir, o <span className={`font-semibold ${dark ? "text-violet-500" : "text-indigo-600"}`}>AutoHub</span> serve como base para futuras funcionalidades relacionadas à gestão de veículos.</p>
                    </Card>
                </Container>
                <section className="mt-20">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className={`text-center text-xl px-6 py-4 border rounded-xl shadow-sm transition-all duration-200 hover:shadow-md 
                            ${dark ? "bg-zinc-700/50 border-neutral-500 hover:border-violet-400 hover:shadow-purple-500" : 
                                "bg-white/80 border-gray-200 hover:border-indigo-300 hover:shadow-indigo-400"}`}
                        >
                            <div className="flex flex-row items-center ms-2">
                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-violet-600/20" : "bg-indigo-500/20"}`}>
                                    <Tag className={`w-4 h-4 transition-all ${dark ? "text-purple-600" : "text-indigo-600"}`}/>
                                </div>
                                <span className="ms-4"><span className="font-medium">{marcas.length}</span> <span className="text-sm text-gray-500">Marcas</span></span>
                            </div>
                        </div>
                        <div className={`text-center text-xl px-6 py-4 border rounded-xl shadow-sm transition-all duration-200 hover:shadow-md 
                            ${dark ? "bg-zinc-700/50 border-neutral-500 hover:border-violet-400 hover:shadow-purple-500" : 
                                "bg-white/80 border-gray-200 hover:border-indigo-300 hover:shadow-indigo-400"}`}
                        >
                            <div className="flex flex-row items-center ms-2">
                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-purple-600/20" : "bg-indigo-500/20"}`}>
                                    <Grid3X3 className={`w-4 h-4 transition-all ${dark ? "text-purple-600" : "text-indigo-600"}`}/>
                                </div>
                                <p className="ms-4"><span className="font-medium">{modelos.length}</span> <span className="text-sm text-gray-500">Modelos</span></p>
                            </div>
                        </div>
                        <div className={`text-center text-xl px-6 py-4 border rounded-xl shadow-sm transition-all duration-200 hover:shadow-md 
                            ${dark ? "bg-zinc-700/50 border-neutral-500 hover:border-violet-400 hover:shadow-purple-500" : 
                                "bg-white/80 border-gray-200 hover:border-indigo-300 hover:shadow-indigo-400"}`}
                        >
                            <div className="flex flex-row items-center ms-2">
                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-green-600/20" : "bg-green-500/20"}`}>
                                    <Shield className={`w-4 h-4 transition-all ${dark ? "text-green-700" : "text-green-600"}`}/>
                                </div>
                                <p className="ms-4"><span className="font-medium">{modelos.filter(m => m.air_bag).length}</span> <span className="text-sm text-gray-500">Com Airbag</span></p>
                            </div>
                        </div>
                        <div className={`text-center text-xl px-6 py-4 border rounded-xl shadow-sm transition-all duration-200 hover:shadow-md 
                            ${dark ? "bg-zinc-700/50 border-neutral-500 hover:border-violet-400 hover:shadow-purple-500" : 
                                "bg-white/80 border-gray-200 hover:border-indigo-300 hover:shadow-indigo-400"}`}
                        >
                            <div className="flex flex-row items-center ms-2">
                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-green-600/20" : "bg-green-500/20"}`}>
                                    <TrendingUp className={`w-4 h-4 transition-all ${dark ? "text-green-700" : "text-green-600"}`}/>
                                </div>
                                <p className="ms-4"><span className="font-medium">{modelos.filter(m => m.abs).length}</span> <span className="text-sm text-gray-500">Com ABS</span></p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="py-20 my-3">
                    <div className="flex flex-row items-center mb-9">
                        <div className="grow py-3 rounded-lg flex items-center justify-center transition-all">
                            <div className={`w-20 h-20 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-violet-600/20" : "bg-indigo-500/20"}`}>
                                <Tag className={`w-10 h-10 transition-all ${dark ? "text-purple-600" : "text-indigo-600"}`}/>
                            </div>
                        </div>
                        <div className="text-left lg:grow-20 mb-2">
                            <p className="text-2xl font-bold">Marcas Registradas.</p>
                            <p className="font-semibold  text-gray-500">Confira as marcas disponíveis no sistema.</p>
                        </div>
                    </div>
                    <ul className="max-w-4xl grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto px-6">
                        {marcas.map((m) => (
                            <li
                                key={m.id}
                                className={`text-center text-xl px-6 py-4 border rounded-xl shadow-sm transition-all duration-200 hover:shadow-md ${
                                    dark
                                        ? "bg-zinc-700/50 border-neutral-500 hover:border-violet-400 hover:shadow-purple-500"
                                        : "bg-white/80 border-gray-200 hover:border-indigo-300 hover:shadow-indigo-400"
                                    }
                                `}
                            >
                                <span className="font-semibold">
                                    {m.nome}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
                <section className="py-10">
                    <div className="flex flex-row items-center mb-9">
                        <div className="grow py-3 rounded-lg flex items-center justify-center transition-all">
                            <div className={`w-20 h-20 flex items-center justify-center rounded-lg transition-all ${dark ? "bg-violet-600/20" : "bg-indigo-500/20"}`}>
                                <Grid3X3 className={`w-10 h-10 transition-all ${dark ? "text-purple-600" : "text-indigo-600"}`}/>
                            </div>
                        </div>
                        <div className="text-left grow-20 mb-2">
                            <p className="text-2xl font-bold">Modelos Registrados</p>
                            <p className="font-semibold text-gray-500">Confira os modelos disponíveis no sistema.</p>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6 px-8 pd-16">
                        {modelos.map((modelo) => {
                            const marca = marcas.find((m) => m.id === modelo.marca_id);
                            return (
                                <div 
                                    key={modelo.id}
                                    className={`rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border hover:-translate-y-1 divide-y ${
                                        dark
                                            ? "bg-zinc-700/50 border-neutral-500"
                                            : "bg-gray-50 border-gray-200 divide-gray-300"
                                        }
                                    `}
                                >
                                    <div>
                                        <img 
                                            src={modelo.imagem || "https://placehold.co/300x200?text=Sem+Imagem"}
                                            alt={modelo.nome}
                                            className="w-full h-48 object-cover"
                                        />
                                    </div>
                                    <div className="pt-1 pb-2">
                                        <p className="text-xl font-bold text-center">{modelo.nome}</p>
                                        <p className={`text-lg font-semibold text-center ${dark ? "text-gray-400" : "text-gray-500"}`}>{marca ? marca.nome : "Desconhecida"}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-0 px-7 pt-1 pb-3">
                                        <div className="flex my-2"><DoorClosed className="w-5 h-5 mt-0.5"/><p className="ps-1"><span className="font-medium">{modelo.numero_portas}</span> Portas</p></div>
                                        <div className="flex my-2"><Shield className="h-5 w-5 mt-0.5"/><p className="ps-1">{modelo.air_bag ? <span className="text-green-500">Airbag</span> : <span className="text-red-500">Sem Airbag</span>}</p></div>
                                        <div className="flex my-1"><Cog className="h-5 w-5 mt-0.5"/><p className="ps-1">{modelo.abs ? <span className="text-green-500">ABS</span> : <span className="text-red-500">Sem ABS</span>}</p></div>
                                    </div>
                                    <div className="py-3 text-blue-600">
                                        <Link
                                            to="/modelos"
                                            className="flex"
                                        >
                                            <List className="w-5 h-5 ms-3"/>
                                            <p className="text-sm ps-2 font-medium">Visualizar lista de Modelos.</p>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>       
    );
}