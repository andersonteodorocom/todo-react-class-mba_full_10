// Componente para mostrar prompt de instalação do PWA
import { useState, useEffect } from 'react';

export function InstallPWA() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [showInstallButton, setShowInstallButton] = useState(false);

    useEffect(() => {
        // Escuta o evento beforeinstallprompt
        const handleBeforeInstallPrompt = (e: Event) => {
            console.log('PWA: Prompt de instalação disponível');
            // Previne o prompt automático
            e.preventDefault();
            // Salva o evento para usar depois
            setDeferredPrompt(e);
            // Mostra nosso botão de instalação
            setShowInstallButton(true);
        };

        // Escuta quando o app foi instalado
        const handleAppInstalled = () => {
            console.log('PWA: App foi instalado');
            setShowInstallButton(false);
            setDeferredPrompt(null);
        };

        // Adiciona os event listeners
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);

        // Cleanup
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        // Mostra o prompt de instalação
        deferredPrompt.prompt();
        
        // Aguarda a escolha do usuário
        const { outcome } = await deferredPrompt.userChoice;
        
        console.log(`PWA: Usuário ${outcome} a instalação`);
        
        // Limpa o prompt salvo
        setDeferredPrompt(null);
        setShowInstallButton(false);
    };

    // Se não deve mostrar o botão, não renderiza nada
    if (!showInstallButton) {
        return null;
    }

    return (
        <div className="fixed bottom-4 right-4 bg-blue-500 text-white p-3 rounded-lg shadow-lg">
            <div className="flex items-center gap-2">
                <span className="text-sm">Instalar como app?</span>
                <button 
                    onClick={handleInstallClick}
                    className="bg-white text-blue-500 px-3 py-1 rounded text-xs font-medium hover:bg-gray-100"
                >
                    Instalar
                </button>
                <button 
                    onClick={() => setShowInstallButton(false)}
                    className="text-white hover:text-gray-200 text-lg leading-none"
                >
                    ×
                </button>
            </div>
        </div>
    );
}

export default InstallPWA;