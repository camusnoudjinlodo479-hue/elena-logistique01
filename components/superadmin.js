// components/superadmin.js
export function renderSuperAdmin(state) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR');
    };

    const getStatusBadge = (status, expiryDate) => {
        const now = new Date();
        const expiry = new Date(expiryDate);
        const daysLeft = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        if (status === 'Revoked') {
            return '<span class="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">Révoquée</span>';
        }
        if (daysLeft < 0) {
            return '<span class="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">Expirée</span>';
        }
        if (daysLeft < 7) {
            return '<span class="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-medium">Expire bientôt</span>';
        }
        return '<span class="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-medium">Active</span>';
    };

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Console Master</h2>
                    <p class="text-blue-100">Gestion des licences et abonnements</p>
                </div>
                <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
            </div>

            <!-- Statistiques -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
                <div class="bg-white/10 backdrop-blur-md rounded-xl p-4">
                    <p class="text-sm opacity-80">Total licences</p>
                    <p class="text-2xl font-bold">${state.masterRegistry.length}</p>
                </div>
                <div class="bg-white/10 backdrop-blur-md rounded-xl p-4">
                    <p class="text-sm opacity-80">Actives</p>
                    <p class="text-2xl font-bold text-green-300">
                        ${state.masterRegistry.filter(l => l.status === 'Active' && new Date(l.expiryDate) > new Date()).length}
                    </p>
                </div>
                <div class="bg-white/10 backdrop-blur-md rounded-xl p-4">
                    <p class="text-sm opacity-80">Machines liées</p>
                    <p class="text-2xl font-bold">${state.masterRegistry.filter(l => l.machineId).length}</p>
                </div>
                <div class="bg-white/10 backdrop-blur-md rounded-xl p-4">
                    <p class="text-sm opacity-80">Expiration ≤ 7j</p>
                    <p class="text-2xl font-bold text-yellow-300">
                        ${state.masterRegistry.filter(l => {
                            const days = Math.ceil((new Date(l.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                            return days > 0 && days < 7;
                        }).length}
                    </p>
                </div>
            </div>
        </div>

        <!-- Barre de recherche -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-4">
            <div class="relative">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input type="text" id="licenseSearch" placeholder="Rechercher par client, clé ou machine..." 
                       onkeyup="filterLicenses()"
                       class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Panneau de création -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden sticky top-6">
                    <div class="gradient-bg p-6 text-white">
                        <h3 class="text-xl font-bold flex items-center">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
                            </svg>
                            Nouvelle licence
                        </h3>
                    </div>

                    <div class="p-6 space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Client</label>
                            <input type="text" id="newClientName" placeholder="Nom du client"
                                   class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" id="newClientEmail" placeholder="client@exemple.com"
                                   class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Durée (jours)</label>
                            <select id="newLicenseDuration" class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                                <option value="30">30 jours (1 mois)</option>
                                <option value="90">90 jours (3 mois)</option>
                                <option value="180">180 jours (6 mois)</option>
                                <option value="365">365 jours (1 an)</option>
                                <option value="730">730 jours (2 ans)</option>
                            </select>
                        </div>

                        <button onclick="generateLicense()"
                                class="w-full py-3 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-all flex items-center justify-center space-x-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            <span>Générer</span>
                        </button>

                        <div id="generatedKeyContainer" class="hidden mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p class="text-xs text-gray-500 mb-2">Nouvelle licence générée :</p>
                            <div class="flex items-center justify-between bg-gray-900 p-3 rounded-lg">
                                <code id="generatedKey" class="text-blue-400 font-mono text-sm"></code>
                                <button onclick="copyGeneratedKey()" class="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Liste des licences -->
            <div class="lg:col-span-2">
                <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
                    <div class="p-6 border-b border-gray-100 bg-gray-50">
                        <h4 class="font-semibold text-gray-800 flex items-center">
                            <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                            Registre des licences (<span id="licenseCount">${state.masterRegistry.length}</span>)
                        </h4>
                    </div>

                    <div id="licenseList" class="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                        ${state.masterRegistry.map(license => `
                            <div class="p-6 hover:bg-gray-50 transition-colors license-item" 
                                 data-client="${license.clientId.toLowerCase()}"
                                 data-key="${license.key.toLowerCase()}"
                                 data-machine="${(license.machineId || '').toLowerCase()}">
                                <div class="flex items-start justify-between">
                                    <div class="flex-1">
                                        <div class="flex items-center space-x-3 mb-3">
                                            <h5 class="font-semibold text-gray-800">${license.clientId}</h5>
                                            ${getStatusBadge(license.status, license.expiryDate)}
                                        </div>

                                        <div class="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p class="text-xs text-gray-400 mb-1">Clé</p>
                                                <code class="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                                    ${formatLicenseKey(license.key)}
                                                </code>
                                            </div>

                                            <div>
                                                <p class="text-xs text-gray-400 mb-1">Machine</p>
                                                ${license.machineId ? `
                                                    <div class="flex items-center space-x-1 text-green-600">
                                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                                                        </svg>
                                                        <span class="text-xs font-medium">${license.machineId}</span>
                                                    </div>
                                                ` : '<span class="text-xs text-gray-400 italic">Non activée</span>'}
                                            </div>

                                            <div>
                                                <p class="text-xs text-gray-400 mb-1">Expiration</p>
                                                <div class="flex items-center space-x-1">
                                                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                    </svg>
                                                    <span class="text-xs font-medium">${formatDate(license.expiryDate)}</span>
                                                </div>
                                            </div>

                                            <div>
                                                <p class="text-xs text-gray-400 mb-1">Création</p>
                                                <span class="text-xs font-medium">${formatDate(license.createdAt)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    ${license.key !== '0000000000000000' ? `
                                        <div class="flex items-center space-x-2 ml-4">
                                            <button onclick="viewLicenseDetails('${license.key}')" 
                                                    class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Détails">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                                </svg>
                                            </button>
                                            <button onclick="revokeLicense('${license.key}')" 
                                                    class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Révoquer">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                </svg>
                                            </button>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de détails de licence -->
    <div id="licenseModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center p-4 z-50">
        <div class="bg-white rounded-3xl max-w-lg w-full shadow-2xl">
            <div class="gradient-bg p-6 text-white rounded-t-3xl">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold">Détails de la licence</h3>
                    <button onclick="hideLicenseModal()" class="p-2 hover:bg-white/20 rounded-lg transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div id="licenseDetails" class="p-6 space-y-4">
                <!-- Les détails seront injectés ici -->
            </div>
        </div>
    </div>
    `;
}

// Fonctions utilitaires
function formatLicenseKey(key) {
    if (key === '0000000000000000') return '0000-0000-0000-0000';
    return key.replace(/(.{4})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4');
}

// Fonctions globales pour la console master
window.filterLicenses = function() {
    const search = document.getElementById('licenseSearch').value.toLowerCase();
    const items = document.querySelectorAll('.license-item');
    let count = 0;
    
    items.forEach(item => {
        const client = item.dataset.client;
        const key = item.dataset.key;
        const machine = item.dataset.machine;
        
        if (client.includes(search) || key.includes(search) || machine.includes(search)) {
            item.style.display = '';
            count++;
        } else {
            item.style.display = 'none';
        }
    });
    
    document.getElementById('licenseCount').textContent = count;
};

window.generateLicense = function() {
    const clientName = document.getElementById('newClientName').value;
    const clientEmail = document.getElementById('newClientEmail').value;
    const duration = parseInt(document.getElementById('newLicenseDuration').value);
    
    if (!clientName) {
        alert('Veuillez saisir le nom du client');
        return;
    }
    
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const key = 'ELENA-' + 
                   Math.random().toString(36).substring(2, 8).toUpperCase() + '-' +
                   Math.random().toString(36).substring(2, 8).toUpperCase();
        
        const newLicense = {
            key: key,
            clientId: clientName,
            clientName: clientName,
            clientEmail: clientEmail,
            expiryDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toISOString(),
            machineId: null,
            durationDays: duration,
            status: 'Active',
            createdAt: new Date().toISOString(),
            lastAccess: null
        };
        
        updateState('masterRegistry', [...appState.masterRegistry, newLicense]);
        
        // Afficher la clé générée
        document.getElementById('generatedKey').textContent = key;
        document.getElementById('generatedKeyContainer').classList.remove('hidden');
        
        // Réinitialiser le formulaire
        document.getElementById('newClientName').value = '';
        document.getElementById('newClientEmail').value = '';
        
        addNotification('Licence générée avec succès', 'success');
    });
};

window.copyGeneratedKey = function() {
    const key = document.getElementById('generatedKey').textContent;
    navigator.clipboard.writeText(key);
    
    // Feedback visuel
    const btn = event.currentTarget;
    btn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
    setTimeout(() => {
        btn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>';
    }, 2000);
};

window.viewLicenseDetails = function(key) {
    import('../app.js').then(({ appState }) => {
        const license = appState.masterRegistry.find(l => l.key === key);
        if (!license) return;
        
        const formatDate = (dateString) => {
            return new Date(dateString).toLocaleString('fr-FR');
        };
        
        const details = `
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <p class="text-xs text-gray-400">Client</p>
                    <p class="font-medium">${license.clientId}</p>
                </div>
                <div>
                    <p class="text-xs text-gray-400">Email</p>
                    <p class="font-medium">${license.clientEmail || 'Non renseigné'}</p>
                </div>
                <div class="col-span-2">
                    <p class="text-xs text-gray-400">Clé</p>
                    <code class="text-sm font-mono text-blue-600">${formatLicenseKey(license.key)}</code>
                </div>
                <div>
                    <p class="text-xs text-gray-400">Machine</p>
                    <p class="font-medium">${license.machineId || 'Non assignée'}</p>
                </div>
                <div>
                    <p class="text-xs text-gray-400">Statut</p>
                    <p class="font-medium">${license.status}</p>
                </div>
                <div>
                    <p class="text-xs text-gray-400">Création</p>
                    <p class="font-medium">${formatDate(license.createdAt)}</p>
                </div>
                <div>
                    <p class="text-xs text-gray-400">Expiration</p>
                    <p class="font-medium">${formatDate(license.expiryDate)}</p>
                </div>
                ${license.lastAccess ? `
                    <div>
                        <p class="text-xs text-gray-400">Dernier accès</p>
                        <p class="font-medium">${formatDate(license.lastAccess)}</p>
                    </div>
                ` : ''}
                ${license.lastIp ? `
                    <div>
                        <p class="text-xs text-gray-400">Dernière IP</p>
                        <p class="font-medium">${license.lastIp}</p>
                    </div>
                ` : ''}
            </div>
            <div class="pt-4 flex space-x-3">
                <button onclick="copyLicenseKey('${license.key}')" 
                        class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                    </svg>
                    <span>Copier la clé</span>
                </button>
                <button onclick="hideLicenseModal()" 
                        class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                    Fermer
                </button>
            </div>
        `;
        
        document.getElementById('licenseDetails').innerHTML = details;
        document.getElementById('licenseModal').classList.remove('hidden');
        document.getElementById('licenseModal').classList.add('flex');
    });
};

window.hideLicenseModal = function() {
    document.getElementById('licenseModal').classList.add('hidden');
    document.getElementById('licenseModal').classList.remove('flex');
};

window.copyLicenseKey = function(key) {
    navigator.clipboard.writeText(key);
    alert('Clé copiée dans le presse-papiers');
};

window.revokeLicense = function(key) {
    if (confirm('Révoquer cette licence ?')) {
        import('../app.js').then(({ appState, updateState, addNotification }) => {
            const updatedRegistry = appState.masterRegistry.filter(l => l.key !== key);
            updateState('masterRegistry', updatedRegistry);
            addNotification('Licence révoquée', 'info');
        });
    }
};