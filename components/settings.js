// components/settings.js
export function renderSettings(state) {
    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Paramètres</h2>
                    <p class="text-blue-100">Configurez votre entrepôt</p>
                </div>
                <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
            </div>
        </div>

        <!-- Tabs -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-2 flex flex-wrap gap-2">
            <button onclick="showSettingsTab('general')" id="tabGeneral" class="tab-btn flex-1 px-4 py-3 rounded-xl font-medium transition-all bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
                Général
            </button>
            <button onclick="showSettingsTab('security')" id="tabSecurity" class="tab-btn flex-1 px-4 py-3 rounded-xl font-medium transition-all text-gray-600 hover:bg-gray-100">
                Sécurité
            </button>
            <button onclick="showSettingsTab('notifications')" id="tabNotifications" class="tab-btn flex-1 px-4 py-3 rounded-xl font-medium transition-all text-gray-600 hover:bg-gray-100">
                Notifications
            </button>
            <button onclick="showSettingsTab('backup')" id="tabBackup" class="tab-btn flex-1 px-4 py-3 rounded-xl font-medium transition-all text-gray-600 hover:bg-gray-100">
                Sauvegarde
            </button>
        </div>

        <!-- Contenu des tabs -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
            <!-- Tab Général -->
            <div id="tabGeneralContent" class="tab-content">
                <h3 class="text-xl font-bold text-gray-800 mb-6">Informations générales</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
                        <input type="text" id="companyName" value="${state.config.companyName}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">IFU</label>
                        <input type="text" id="ifu" value="${state.config.ifu || ''}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Superviseur</label>
                        <input type="text" id="supervisor" value="${state.config.supervisor}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" id="email" value="${state.config.supervisorEmail || ''}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                        <input type="tel" id="phone" value="${state.config.supervisorPhone || ''}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                        <input type="text" id="address" value="${state.config.companyAddress || ''}"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                </div>
            </div>

            <!-- Tab Sécurité -->
            <div id="tabSecurityContent" class="tab-content hidden">
                <h3 class="text-xl font-bold text-gray-800 mb-6">Sécurité & Licence</h3>
                <div class="space-y-6">
                    <div class="bg-gray-50 rounded-xl p-6">
                        <p class="text-sm font-medium text-gray-700 mb-2">Clé de licence</p>
                        <div class="relative">
                            <input type="password" id="licenseKey" value="${state.config.licenseKey || 'Non activée'}" readonly
                                   class="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl font-mono text-blue-600 pr-12">
                            <button onclick="toggleLicenseVisibility()" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                            </button>
                        </div>
                        <p class="text-sm text-gray-500 mt-2">ID Machine: ${state.config.machineId}</p>
                    </div>

                    <div class="bg-gray-50 rounded-xl p-6">
                        <p class="text-sm font-medium text-gray-700 mb-2">Expiration</p>
                        <p class="text-lg font-semibold text-gray-800">
                            ${state.config.expiryDate ? new Date(state.config.expiryDate).toLocaleDateString('fr-FR') : 'Non définie'}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Tab Notifications -->
            <div id="tabNotificationsContent" class="tab-content hidden">
                <h3 class="text-xl font-bold text-gray-800 mb-6">Notifications</h3>
                <div class="space-y-4">
                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                            <p class="font-medium text-gray-800">Alertes stock bas</p>
                            <p class="text-sm text-gray-500">Seuil: ${state.config.settings?.lowStockThreshold || 10} unités</p>
                        </div>
                        <input type="range" id="lowStockThreshold" min="1" max="50" 
                               value="${state.config.settings?.lowStockThreshold || 10}"
                               onchange="updateRangeValue(this.value, 'lowStockValue')"
                               class="w-32">
                    </div>

                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                            <p class="font-medium text-gray-800">Alerte expiration</p>
                            <p class="text-sm text-gray-500">Seuil: <span id="expiryValue">${state.config.settings?.expiryWarningDays || 30}</span> jours</p>
                        </div>
                        <input type="range" id="expiryWarningDays" min="7" max="90" 
                               value="${state.config.settings?.expiryWarningDays || 30}"
                               onchange="updateRangeValue(this.value, 'expiryValue')"
                               class="w-32">
                    </div>

                    <label class="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer">
                        <div>
                            <p class="font-medium text-gray-800">Sauvegarde automatique</p>
                            <p class="text-sm text-gray-500">Effectuer une sauvegarde quotidienne</p>
                        </div>
                        <input type="checkbox" id="autoBackup" ${state.config.settings?.autoBackup ? 'checked' : ''}
                               class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500">
                    </label>
                </div>
            </div>

            <!-- Tab Sauvegarde -->
            <div id="tabBackupContent" class="tab-content hidden">
                <h3 class="text-xl font-bold text-gray-800 mb-6">Sauvegarde des données</h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button onclick="exportAllData()"
                            class="p-6 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 transition-all text-center group">
                        <svg class="w-12 h-12 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        <p class="font-semibold text-blue-800">Exporter</p>
                        <p class="text-sm text-blue-600 mt-1">Télécharger une sauvegarde</p>
                    </button>

                    <div class="relative">
                        <input type="file" id="importFile" accept=".json" class="hidden" onchange="importData()">
                        <button onclick="document.getElementById('importFile').click()"
                                class="w-full p-6 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 transition-all text-center group">
                            <svg class="w-12 h-12 text-purple-600 mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12"></path>
                            </svg>
                            <p class="font-semibold text-purple-800">Importer</p>
                            <p class="text-sm text-purple-600 mt-1">Restaurer une sauvegarde</p>
                        </button>
                    </div>
                </div>

                <div class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                    <div class="flex items-start space-x-3">
                        <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                        <p class="text-sm text-amber-700">
                            Les sauvegardes sont essentielles pour la continuité de votre activité. Effectuez-en régulièrement.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Bouton de sauvegarde -->
            <div class="mt-8 pt-6 border-t border-gray-200">
                <button onclick="saveSettings()"
                        class="px-8 py-3 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-all">
                    Enregistrer les modifications
                </button>
            </div>
        </div>
    </div>
    `;
}

// Fonctions globales pour les paramètres
window.showSettingsTab = function(tab) {
    // Masquer tous les contenus
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    // Afficher le contenu sélectionné
    document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}Content`).classList.remove('hidden');
    
    // Mettre à jour les styles des boutons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-gradient-to-r', 'from-blue-600', 'to-purple-600', 'text-white', 'shadow-lg');
        btn.classList.add('text-gray-600', 'hover:bg-gray-100');
    });
    document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('bg-gradient-to-r', 'from-blue-600', 'to-purple-600', 'text-white', 'shadow-lg');
    document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.remove('text-gray-600', 'hover:bg-gray-100');
};

window.updateRangeValue = function(value, elementId) {
    document.getElementById(elementId).textContent = value;
};

window.toggleLicenseVisibility = function() {
    const input = document.getElementById('licenseKey');
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
};

window.saveSettings = function() {
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const newConfig = {
            ...appState.config,
            companyName: document.getElementById('companyName').value,
            ifu: document.getElementById('ifu').value,
            supervisor: document.getElementById('supervisor').value,
            supervisorEmail: document.getElementById('email').value,
            supervisorPhone: document.getElementById('phone').value,
            companyAddress: document.getElementById('address').value,
            settings: {
                ...appState.config.settings,
                lowStockThreshold: parseInt(document.getElementById('lowStockThreshold').value),
                expiryWarningDays: parseInt(document.getElementById('expiryWarningDays').value),
                autoBackup: document.getElementById('autoBackup').checked
            }
        };
        
        updateState('config', newConfig);
        addNotification('Paramètres enregistrés', 'success');
    });
};

window.exportAllData = function() {
    import('../app.js').then(({ appState }) => {
        const exportData = {
            beverages: appState.beverages,
            stock: appState.stock,
            transactions: appState.transactions,
            breakageLogs: appState.breakageLogs,
            config: appState.config,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `elena_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
    });
};

window.importData = function() {
    const file = document.getElementById('importFile').files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (confirm("Attention : l'importation écrasera toutes vos données actuelles. Continuer ?")) {
                import('../app.js').then(({ updateState, addNotification }) => {
                    if (data.beverages) updateState('beverages', data.beverages);
                    if (data.stock) updateState('stock', data.stock);
                    if (data.transactions) updateState('transactions', data.transactions);
                    if (data.breakageLogs) updateState('breakageLogs', data.breakageLogs);
                    if (data.config) updateState('config', data.config);
                    
                    addNotification('Données restaurées avec succès', 'success');
                    setTimeout(() => window.location.reload(), 1500);
                });
            }
        } catch (err) {
            alert('Fichier de sauvegarde invalide');
        }
    };
    reader.readAsText(file);
};