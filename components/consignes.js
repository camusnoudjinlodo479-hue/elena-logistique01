// components/consignes.js
export function renderConsignes(state) {
    const totalBreakage = state.breakageLogs.reduce((acc, curr) => acc + curr.quantity, 0);
    const totalCost = state.breakageLogs.reduce((acc, curr) => acc + curr.cost, 0);
    const formatMoney = (amount) => {
        return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
    };

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Consignes & Casse</h2>
                    <p class="text-blue-100">Gérez les pertes et les bouteilles cassées</p>
                </div>
                <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
            </div>
        </div>

        <!-- Statistiques -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-red-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Total incidents</p>
                <p class="text-2xl font-bold text-gray-800">${state.breakageLogs.length}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-orange-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Bouteilles cassées</p>
                <p class="text-2xl font-bold text-gray-800">${totalBreakage}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-purple-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Valeur des pertes</p>
                <p class="text-2xl font-bold text-purple-600">${formatMoney(totalCost)}</p>
            </div>
        </div>

        <!-- Bouton d'ajout -->
        <div class="flex justify-end">
            <button onclick="showBreakageModal()" class="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center space-x-2 shadow-lg">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                <span>Nouvelle casse</span>
            </button>
        </div>

        <!-- Liste des casses -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <table class="w-full">
                <thead class="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Produit</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Quantité</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Raison</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Coût</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Agent</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    ${state.breakageLogs.map(log => `
                        <tr class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4">
                                <div class="flex items-center space-x-2">
                                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    <span class="text-sm">${new Date(log.date).toLocaleDateString('fr-FR')}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4 font-medium text-gray-800">${log.beverageName}</td>
                            <td class="px-6 py-4 text-right font-bold text-red-600">${log.quantity}</td>
                            <td class="px-6 py-4 text-gray-600">${log.reason}</td>
                            <td class="px-6 py-4 text-right font-bold text-purple-600">${formatMoney(log.cost)}</td>
                            <td class="px-6 py-4">
                                <div class="flex items-center space-x-2">
                                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                    <span class="text-sm text-gray-600">${log.user}</span>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                    ${state.breakageLogs.length === 0 ? `
                        <tr>
                            <td colspan="6" class="px-6 py-20 text-center text-gray-400">
                                <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                                </svg>
                                <p class="text-lg font-medium">Aucune casse enregistrée</p>
                            </td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>
    </div>

    <!-- Modal d'ajout de casse -->
    <div id="breakageModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center p-4 z-50">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl">
            <div class="gradient-bg p-6 text-white rounded-t-3xl">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold">Nouvelle casse</h3>
                    <button onclick="hideBreakageModal()" class="p-2 hover:bg-white/20 rounded-lg transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <form id="breakageForm" onsubmit="return false;" class="p-6 space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Produit</label>
                    <select id="breakageProduct" required class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="">Sélectionner un produit</option>
                        ${state.beverages.map(b => `
                            <option value="${b.id}">${b.name}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
                    <input type="number" id="breakageQuantity" min="1" required
                           class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Coût unitaire (FCFA)</label>
                    <input type="number" id="breakageCost" min="0" required
                           class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Raison</label>
                    <select id="breakageReason" required class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="">Sélectionner</option>
                        <option value="Casse">Casse</option>
                        <option value="Périmé">Périmé</option>
                        <option value="Perte">Perte</option>
                        <option value="Vol">Vol</option>
                        <option value="Autre">Autre</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Notes (optionnel)</label>
                    <textarea id="breakageNotes" rows="3" placeholder="Informations complémentaires..."
                              class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                </div>

                <div class="flex space-x-3 pt-4">
                    <button type="button" onclick="submitBreakage()"
                            class="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                        Enregistrer
                    </button>
                    <button type="button" onclick="hideBreakageModal()"
                            class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                        Annuler
                    </button>
                </div>
            </form>
        </div>
    </div>
    `;
}

// Fonctions globales pour la casse
window.showBreakageModal = function() {
    document.getElementById('breakageModal').classList.remove('hidden');
    document.getElementById('breakageModal').classList.add('flex');
};

window.hideBreakageModal = function() {
    document.getElementById('breakageModal').classList.add('hidden');
    document.getElementById('breakageModal').classList.remove('flex');
    document.getElementById('breakageForm').reset();
};

window.submitBreakage = function() {
    const productId = document.getElementById('breakageProduct').value;
    const quantity = parseInt(document.getElementById('breakageQuantity').value);
    const cost = parseInt(document.getElementById('breakageCost').value);
    const reason = document.getElementById('breakageReason').value;
    const notes = document.getElementById('breakageNotes').value;

    if (!productId || !quantity || !cost || !reason) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }

    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const beverage = appState.beverages.find(b => b.id === productId);
        
        const newLog = {
            id: 'br-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
            beverageId: productId,
            beverageName: beverage.name,
            quantity: quantity,
            cost: cost * quantity,
            reason: reason,
            user: appState.config.supervisor || 'Justin',
            date: new Date().toISOString(),
            notes: notes
        };

        updateState('breakageLogs', [...appState.breakageLogs, newLog]);
        addNotification('Casse enregistrée', 'warning');
        
        hideBreakageModal();
    });
};