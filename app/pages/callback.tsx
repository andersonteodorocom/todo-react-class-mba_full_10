// Página de callback do GitHub OAuth
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { githubAuth } from '../services/github-auth';

export default function CallbackPage() {
    const [status, setStatus] = useState('Processando login...');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        console.log('Página de callback carregada');
        
        // Função para processar o callback
        const processCallback = async () => {
            try {
                // Pega o código da URL
                const code = githubAuth.getCodeFromUrl();
                
                if (!code) {
                    throw new Error('Código não encontrado na URL');
                }

                setStatus('Trocando código por token...');
                
                // Troca código por token
                const tokenData = await githubAuth.exchangeCodeForToken(code);
                
                if (!tokenData.access_token) {
                    throw new Error('Não foi possível obter token de acesso');
                }

                setStatus('Buscando informações do usuário...');
                
                // Pega informações do usuário
                const userInfo = await githubAuth.getUserInfo(tokenData.access_token);
                
                // Salva dados do usuário
                githubAuth.saveUserData(tokenData.access_token, userInfo);
                
                setStatus('Login realizado com sucesso! Redirecionando...');
                
                // Redireciona para a home após 2 segundos
                setTimeout(() => {
                    navigate('/');
                }, 2000);
                
            } catch (error: any) {
                console.error('Erro no callback:', error);
                setError(error.message || 'Erro desconhecido');
                setStatus('Erro no login');
            }
        };

        processCallback();
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8 p-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900">
                        🔐 Autenticando...
                    </h2>
                    
                    <div className="mt-8">
                        {error ? (
                            <div className="text-red-600 p-4 bg-red-50 rounded-lg">
                                <p className="font-medium">❌ {error}</p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                                >
                                    Voltar para Home
                                </button>
                            </div>
                        ) : (
                            <div className="text-blue-600 p-4 bg-blue-50 rounded-lg">
                                <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                                <p className="font-medium">⏳ {status}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}