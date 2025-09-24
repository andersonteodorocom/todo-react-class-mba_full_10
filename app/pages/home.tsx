import React from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router"
import type { ThemeState } from "~/store/theme.slice"
import GitHubLogin from "../components/github-login"

export default function HomePage() {
    const theme = useSelector((state: { theme: ThemeState }) => state.theme)

    return (
        <div className={`page ${theme.mode} min-h-screen bg-gray-50`}>
            <div className="container mx-auto px-4 py-8">
                <header className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        📋 Todo App
                    </h1>
                    <p className="text-gray-600">
                        Organize suas tarefas de forma simples
                    </p>
                </header>

                <main className="max-w-md mx-auto space-y-6">
                    {/* Componente de Login com GitHub */}
                    <GitHubLogin />

                    {/* Links para as funcionalidades */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">🚀 Funcionalidades</h2>
                        <div className="space-y-3">
                            <Link 
                                to="/tasks" 
                                className="block w-full bg-blue-500 text-white text-center py-3 px-4 rounded-lg hover:bg-blue-600"
                            >
                                📝 Ver Minhas Tarefas
                            </Link>
                            <Link 
                                to="/task/create" 
                                className="block w-full bg-green-500 text-white text-center py-3 px-4 rounded-lg hover:bg-green-600"
                            >
                                ➕ Criar Nova Tarefa
                            </Link>
                        </div>
                    </div>

                    {/* Informações sobre PWA */}
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="font-semibold text-gray-800 mb-2">📱 App Instalável</h3>
                        <p className="text-sm text-gray-600">
                            Este é um PWA! Você pode instalá-lo como um app nativo no seu celular ou computador.
                        </p>
                    </div>
                </main>
            </div>
        </div>
    )
}