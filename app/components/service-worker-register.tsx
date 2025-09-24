// Componente simples para registrar o Service Worker
import { useEffect } from 'react';

export function ServiceWorkerRegister() {
    useEffect(() => {
        // Só registra o Service Worker se estivermos no navegador e suportar
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
            console.log('Registrando Service Worker...');
            
            navigator.serviceWorker.register('/service-worker.js')
                .then(function(registration) {
                    console.log('Service Worker registrado com sucesso:', registration);
                })
                .catch(function(error) {
                    console.log('Erro ao registrar Service Worker:', error);
                });
        }
    }, []);

    // Este componente não renderiza nada visível
    return null;
}

export default ServiceWorkerRegister;