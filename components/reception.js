// components/reception.js
export function renderReception(state) {
    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Réception</h2>
                    <p class="text-blue-100">Enregistrez les nouvelles livraisons</p>
                </div>
                <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                </svg>
            </div>
        </div>

        <!-- Formulaire de réception -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">Nouvelle réception</h3>

            <form id="receptionForm" onsubmit="return false;" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Produit</label>
                        <select id="receptionProduct" required class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Sélectionner un produit</option>
                            ${state.beverages.map(b => `
                                <option value="${b.id}">${b.name} - ${b.brand}</option>
                            `).join('')}
                        </select>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Fournisseur</label>
                        <input type="text" id="receptionSupplier" placeholder="Nom du fournisseur"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Numéro de lot</label>
                        <input type="text" id="receptionLot" placeholder="Ex: LOT-2024-001" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Date d'expiration</label>
                        <input type="date" id="receptionExpiry" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Quantité reçue</label>
                        <input type="number" id="receptionQuantity" min="1" placeholder="0" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Emplacement</label>
                        <input type="text" id="receptionSlot" placeholder="Ex: A-01-02" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Notes (optionnel)</label>
                        <textarea id="receptionNotes" rows="3" placeholder="Informations complémentaires..."
                                  class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                </div>

                <div class="pt-4">
                    <button type="button" onclick="submitReception()"
                            class="w-full py-4 gradient-bg text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all">
                        Valider la réception
                    </button>
                </div>
            </form>
        </div>

        <!-- Dernières réceptions -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
            <h3 class="text-xl font-bold text-gray-800 mb-6">Dernières réceptions</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${state.stock.slice(-3).reverse().map(item => {
                    const beverage = state.beverages.find(b => b.id === item.beverageId);
                    return `
                    <div class="bg-gray-50 rounded-2xl p-6">
                        <div class="flex items-center space-x-4 mb-4">
                            <div class="w-14 h-14 bg-white text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-sm border border-gray-100">
                                +${item.quantity}
                            </div>
                            <div>
                                <p class="font-bold text-gray-800">${beverage?.name || 'Produit'}</p>
                                <p class="text-xs text-gray-500">Lot ${item.lotNumber}</p>
                            </div>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-200">
                            <span class="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold">
                                ${item.slotId}
                            </span>
                            <span class="text-xs text-gray-400">${new Date(item.receivedDate).toLocaleDateString('fr-FR')}</span>
                        </div>
                    </div>
                    `;
                }).join('')}
                ${state.stock.length === 0 ? `
                    <div class="col-span-3 text-center text-gray-400 py-8">
                        <p>Aucune réception enregistrée</p>
                    </div>
                ` : ''}
            </div>
        </div>
    </div>
    `;
}

// Fonctions globales pour la réception
window.submitReception = function() {
    const productId = document.getElementById('receptionProduct').value;
    const supplier = document.getElementById('receptionSupplier').value;
    const lot = document.getElementById('receptionLot').value;
    const expiry = document.getElementById('receptionExpiry').value;
    const quantity = parseInt(document.getElementById('receptionQuantity').value);
    const slot = document.getElementById('receptionSlot').value;
    const notes = document.getElementById('receptionNotes').value;

    if (!productId || !lot || !expiry || !quantity || !slot) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }

    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const beverage = appState.beverages.find(b => b.id === productId);
        
        const newItem = {
            id: 'st-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
            beverageId: productId,
            lotNumber: lot,
            expiryDate: expiry,
            quantity: quantity,
            unit: beverage?.unit || 'Caisse',
            slotId: slot,
            receivedDate: new Date().toISOString(),
            supplier: supplier || 'Fournisseur standard',
            notes: notes
        };

        updateState('stock', [...appState.stock, newItem]);
        addNotification('Réception enregistrée avec succès', 'success');
        
        // Réinitialiser le formulaire
        document.getElementById('receptionForm').reset();
    });
};