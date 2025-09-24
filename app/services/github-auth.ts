// Serviço simples para autenticação com GitHub OAuth
export class GitHubAuthService {
    private clientId: string;
    private redirectUri: string;

    constructor() {
        // Pega as configurações do arquivo .env
        this.clientId = import.meta.env.VITE_GITHUB_CLIENT_ID || '';
        this.redirectUri = import.meta.env.VITE_GITHUB_REDIRECT_URI || 'http://localhost:5173/callback';
        
        console.log('GitHub OAuth configurado:', { 
            clientId: this.clientId ? 'Configurado' : 'NÃO configurado',
            redirectUri: this.redirectUri 
        });
    }

    // Redireciona para o GitHub para fazer login
    login() {
        if (!this.clientId) {
            alert('Erro: GitHub Client ID não configurado no arquivo .env');
            return;
        }

        // URL de autorização do GitHub
        const githubAuthUrl = `https://github.com/login/oauth/authorize?` +
            `client_id=${this.clientId}&` +
            `redirect_uri=${encodeURIComponent(this.redirectUri)}&` +
            `scope=user:email`;

        console.log('Redirecionando para GitHub:', githubAuthUrl);
        
        // Redireciona para o GitHub
        window.location.href = githubAuthUrl;
    }

    // Pega o código da URL depois do redirect
    getCodeFromUrl(): string | null {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        
        console.log('Código recebido do GitHub:', code ? 'Sim' : 'Não');
        return code;
    }

    // Troca o código por um token (versão simplificada)
    async exchangeCodeForToken(code: string): Promise<any> {
        try {
            console.log('Tentando trocar código por token...');
            
            // Em produção, isso deveria ser feito no backend por segurança
            // Aqui é apenas um exemplo simples
            const response = await fetch('https://github.com/login/oauth/access_token', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    client_id: this.clientId,
                    client_secret: import.meta.env.VITE_GITHUB_CLIENT_SECRET,
                    code: code,
                })
            });

            const data = await response.json();
            console.log('Resposta do GitHub:', data);
            
            return data;
        } catch (error) {
            console.error('Erro ao trocar código por token:', error);
            throw error;
        }
    }

    // Pega informações do usuário usando o token
    async getUserInfo(accessToken: string): Promise<any> {
        try {
            console.log('Buscando informações do usuário...');
            
            const response = await fetch('https://api.github.com/user', {
                headers: {
                    'Authorization': `token ${accessToken}`,
                    'Accept': 'application/json',
                }
            });

            const userInfo = await response.json();
            console.log('Informações do usuário:', userInfo);
            
            return userInfo;
        } catch (error) {
            console.error('Erro ao buscar informações do usuário:', error);
            throw error;
        }
    }

    // Logout simples
    logout() {
        // Remove dados do usuário do localStorage
        localStorage.removeItem('github_token');
        localStorage.removeItem('github_user');
        
        console.log('Usuário deslogado');
        
        // Redireciona para home
        window.location.href = '/';
    }

    // Verifica se usuário está logado
    isLoggedIn(): boolean {
        const token = localStorage.getItem('github_token');
        const user = localStorage.getItem('github_user');
        
        return !!(token && user);
    }

    // Pega usuário salvo
    getStoredUser(): any | null {
        const userJson = localStorage.getItem('github_user');
        return userJson ? JSON.parse(userJson) : null;
    }

    // Salva token e usuário
    saveUserData(token: string, user: any) {
        localStorage.setItem('github_token', token);
        localStorage.setItem('github_user', JSON.stringify(user));
        
        console.log('Dados do usuário salvos no localStorage');
    }
}

// Exporta uma instância única
export const githubAuth = new GitHubAuthService();