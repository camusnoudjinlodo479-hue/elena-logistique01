// components/activation.js
export function renderActivation(state) {
    return `
    <div class="min-h-screen gradient-bg flex items-center justify-center p-4 relative overflow-hidden">
        <!-- Éléments décoratifs -->
        <div class="absolute inset-0 overflow-hidden">
            <div class="absolute -top-40 -right-40 w-80 h-80 bg-white/20 rounded-full blur-3xl animate-blob"></div>
            <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        <!-- Carte d'activation -->
        <div class="relative glass-card rounded-3xl shadow-2xl max-w-md w-full p-8 z-10 animate-fade-in">
            <!-- Logo -->
            <div class="text-center mb-8">
                <div class="flex justify-center mb-4">
                    <div class="gradient-bg p-4 rounded-2xl shadow-lg">
                        <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                        </svg>
                    </div>
                </div>
                <h1 class="text-3xl font-bold gradient-text">ELENA LOGISTIQUE</h1>
                <p class="text-gray-500 mt-2">Logiciel de Gestion d'Entreprise</p>
            </div>

            <!-- Message d'activation -->
            <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <div class="flex items-start space-x-3">
                    <div class="bg-amber-100 p-2 rounded-lg">
                        <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                    </div>
                    <div>
                        <h3 class="font-semibold text-amber-800">Activation Requise</h3>
                        <p class="text-sm text-amber-600">Veuillez entrer votre code de licence pour accéder à l'entreprise.</p>
                    </div>
                </div>
            </div>

            <!-- Formulaire -->
            <form onsubmit="handleActivate(event)" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Code de licence</label>
                    <input type="text" id="licenseKey" placeholder="ELENA-XXXX-XXXX" 
                           class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white/50">
                </div>

                <div class="bg-gray-50 rounded-xl p-3">
                    <p class="text-xs text-gray-500">ID Machine: <span class="font-mono text-gray-700">${state.config.machineId}</span></p>
                </div>

                <button type="submit" 
                        class="w-full gradient-bg text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2 group">
                    <span>ACTIVER MON LOGICIEL</span>
                    <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                </button>
            </form>

            <p class="text-xs text-center text-gray-400 mt-6">© 2026 ELENA Logistique. Tous droits réservés.</p>
        </div>
    </div>
    `;
}

// Fonction d'activation (à attacher globalement)
window.handleActivate = function(e) {
    e.preventDefault();
    const key = document.getElementById('licenseKey').value;
    
    // Chercher la licence dans le registre
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const license = appState.masterRegistry.find(l => l.key === key);
        
        if (license) {
            // Vérifier si la licence est déjà utilisée
            if (license.machineId && license.machineId !== appState.config.machineId && key !== '0000000000000000') {
                addNotification("Cette clé est déjà liée à une autre machine.", 'error');
                return;
            }

            // Calculer la date d'expiration
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + license.durationDays);
            
            // Mettre à jour la configuration
            const newConfig = {
                ...appState.config,
                isActive: true,
                licenseKey: key,
                expiryDate: key === '0000000000000000' ? '2099-12-31' : expiryDate.toISOString().split('T')[0],
                supervisor: license.clientId
            };
            
            updateState('config', newConfig);
            
            // Mettre à jour le registre
            const updatedRegistry = appState.masterRegistry.map(l => 
                l.key === key ? { ...l, machineId: appState.config.machineId, status: 'Active', lastAccess: new Date().toISOString() } : l
            );
            updateState('masterRegistry', updatedRegistry);
            
            addNotification('Activation réussie !', 'success');
        } else {
            addNotification("Clé invalide. Veuillez contacter Justin.", 'error');
        }
    });
};