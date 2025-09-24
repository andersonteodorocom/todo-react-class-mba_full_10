import { useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import type { ThemeState } from "~/store/theme.slice"

const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID
const authServerUrl = 'https://github.com/login/oauth/authorize'
const redirectUri = import.meta.env.VITE_GITHUB_REDIRECT_URI || 'http://localhost:5173/auth/callback'

console.log('Debug - Variáveis de ambiente:', {
    VITE_GITHUB_CLIENT_ID: import.meta.env.VITE_GITHUB_CLIENT_ID,
    VITE_GITHUB_REDIRECT_URI: import.meta.env.VITE_GITHUB_REDIRECT_URI,
    clientId,
    redirectUri
});

export default function LoginPage() {

    const theme = useSelector((state: { theme: ThemeState }) => state.theme)
    const navigate = useNavigate()
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [user, setUser] = useState<any>(null)

    // Verifica se usuário já está logado
    useEffect(() => {
        const token = localStorage.getItem('github_token')
        const userData = localStorage.getItem('github_user')
        
        if (token && userData) {
            setIsLoggedIn(true)
            setUser(JSON.parse(userData))
        }
    }, [])

    function signInGithub() {
        console.log('=== DEBUG SIGNIN ===');
        console.log('import.meta.env:', import.meta.env);
        console.log('VITE_GITHUB_CLIENT_ID diretamente:', import.meta.env.VITE_GITHUB_CLIENT_ID);
        console.log('clientId variável:', clientId);
        console.log('redirectUri variável:', redirectUri);
        console.log('Variáveis do .env:', { clientId, redirectUri });
        
        if (!clientId) {
            alert('Erro: GitHub Client ID não configurado!');
            return;
        }
        const url = `${authServerUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=user:email`;
        console.log('URL de redirecionamento completa:', url);
        window.open(url, '_self');
    }

    function logout() {
        localStorage.removeItem('github_token')
        localStorage.removeItem('github_user')
        setIsLoggedIn(false)
        setUser(null)
        console.log('Usuário deslogado')
    }

    function goToTasks() {
        navigate('/tasks')
    }

    // Se já estiver logado, mostra opções
    if (isLoggedIn && user) {
        return (
            <div className={`page ${theme.mode}`}>
                <header>
                    <h1>Bem-vindo!</h1>
                </header>
                <main>
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                        <img 
                            src={user.avatar_url} 
                            alt={user.name || user.login}
                            style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '10px' }}
                        />
                        <h2>👋 Olá, {user.name || user.login}!</h2>
                        <p>Você está logado via GitHub</p>
                        
                        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '20px auto' }}>
                            <button 
                                onClick={goToTasks}
                                className="githubButton"
                                style={{ backgroundColor: '#007bff' }}
                            >
                                📝 Ver Minhas Tarefas
                            </button>
                            
                            <button 
                                onClick={() => navigate('/task/create')}
                                className="githubButton"
                                style={{ backgroundColor: '#28a745' }}
                            >
                                ➕ Criar Nova Tarefa
                            </button>
                            
                            <button 
                                onClick={logout}
                                className="githubButton"
                                style={{ backgroundColor: '#dc3545' }}
                            >
                                🚪 Sair
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        )
    }

    return (
        <div className={`page ${theme.mode}`}>
            <header>
                <h1>Página de Acesso</h1>
            </header>

            <main>
                <button className="githubButton" onClick={signInGithub}>
                    Entrar com GitHub
                </button>
            </main>
        </div>
    )
}