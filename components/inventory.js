// components/inventory.js
export function renderInventory(state) {
    const getBeverage = (id) => state.beverages.find(b => b.id === id);

    const totalItems = state.stock.reduce((acc, curr) => acc + curr.quantity, 0);
    const expiringSoon = state.stock.filter(item => {
        const days = Math.ceil((new Date(item.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        return days <= 30 && days > 0;
    }).length;

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <h2 class="text-3xl font-bold mb-2">Gestion du Stock</h2>
            <p class="text-blue-100">Consultez et gérez vos lots en rayon</p>
        </div>

        <!-- Statistiques -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-2">
                    <div class="bg-blue-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                        </svg>
                    </div>
                    <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                </div>
                <p class="text-sm text-gray-500 mb-1">Total articles</p>
                <p class="text-2xl font-bold text-gray-800">${state.stock.length}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-2">
                    <div class="bg-green-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4v16l8-4 8 4V7z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Unités totales</p>
                <p class="text-2xl font-bold text-gray-800">${totalItems.toLocaleString()}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-2">
                    <div class="bg-yellow-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Expiration ≤ 30j</p>
                <p class="text-2xl font-bold text-yellow-600">${expiringSoon}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-2">
                    <div class="bg-purple-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Emplacements</p>
                <p class="text-2xl font-bold text-gray-800">${new Set(state.stock.map(s => s.slotId)).size}</p>
            </div>
        </div>

        <!-- Barre de recherche -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-4">
            <div class="relative">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input type="text" id="inventorySearch" placeholder="Rechercher un lot, un produit ou un emplacement..." 
                       onkeyup="filterInventory()"
                       class="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            </div>
        </div>

        <!-- Tableau des stocks -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <table class="w-full">
                <thead class="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Lot</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Produit</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Quantité</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Emplacement</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Expiration</th>
                        <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody id="inventoryTableBody" class="divide-y divide-gray-100">
                    ${state.stock.map(item => {
                        const beverage = getBeverage(item.beverageId);
                        const daysToExpiry = Math.ceil(
                            (new Date(item.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                        );
                        const expiryStatus = daysToExpiry <= 0 ? 'expired' : daysToExpiry <= 30 ? 'warning' : 'good';
                        const expiryClass = expiryStatus === 'expired' ? 'text-red-600' : 
                                           expiryStatus === 'warning' ? 'text-yellow-600' : 'text-gray-600';

                        return `
                        <tr class="hover:bg-gray-50 transition-colors inventory-row" 
                            data-lot="${item.lotNumber.toLowerCase()}" 
                            data-product="${beverage?.name.toLowerCase() || ''}" 
                            data-slot="${item.slotId.toLowerCase()}">
                            <td class="px-6 py-4 font-mono text-sm font-medium text-gray-600">${item.lotNumber}</td>
                            <td class="px-6 py-4">
                                <p class="font-medium text-gray-800">${beverage?.name || 'Produit inconnu'}</p>
                                <p class="text-xs text-gray-400">${beverage?.brand || ''}</p>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <span class="quantity-display font-bold text-lg text-gray-800">${item.quantity}</span>
                                <input type="number" id="qty-${item.id}" value="${item.quantity}" 
                                       class="quantity-input hidden w-24 px-2 py-1 text-right border border-blue-500 rounded-lg">
                            </td>
                            <td class="px-6 py-4">
                                <span class="px-3 py-1 bg-gray-800 text-white rounded-lg text-xs font-bold">
                                    ${item.slotId}
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center space-x-2">
                                    <svg class="w-4 h-4 ${expiryClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    <span class="text-sm font-medium ${expiryClass}">
                                        ${new Date(item.expiryDate).toLocaleDateString('fr-FR')}
                                        ${daysToExpiry > 0 && daysToExpiry <= 30 ? ` (${daysToExpiry}j)` : ''}
                                    </span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-center space-x-2">
                                    <button onclick="editStock('${item.id}')" 
                                            class="edit-btn p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Modifier">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                        </svg>
                                    </button>
                                    <button onclick="saveStock('${item.id}')" 
                                            class="save-btn hidden p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                            title="Valider">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </button>
                                    <button onclick="cancelEdit('${item.id}')" 
                                            class="cancel-btn hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                            title="Annuler">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                        </svg>
                                    </button>
                                    <button onclick='deleteStock("${item.id}")' 
                                            class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Supprimer">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        `;
                    }).join('')}
                    ${state.stock.length === 0 ? `
                        <tr>
                            <td colspan="6" class="px-6 py-20 text-center text-gray-400">
                                <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                                </svg>
                                <p class="text-lg font-medium">Aucun stock disponible</p>
                            </td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>

        <!-- Note d'information -->
        <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <div class="flex items-start space-x-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
                <p class="text-sm text-amber-700">
                    <strong>Rappel FEFO :</strong> Les produits avec une date d'expiration proche (≤ 30 jours) sont surlignés en jaune. 
                    Pensez à les sortir en priorité.
                </p>
            </div>
        </div>
    </div>
    `;
}

// Fonctions globales pour l'inventaire
window.filterInventory = function() {
    const search = document.getElementById('inventorySearch').value.toLowerCase();
    const rows = document.querySelectorAll('.inventory-row');
    
    rows.forEach(row => {
        const lot = row.dataset.lot;
        const product = row.dataset.product;
        const slot = row.dataset.slot;
        
        if (lot.includes(search) || product.includes(search) || slot.includes(search)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
};

window.editStock = function(id) {
    const row = document.querySelector(`tr:has(button[onclick="editStock('${id}')"])`).closest('tr');
    const display = row.querySelector('.quantity-display');
    const input = row.querySelector('.quantity-input');
    const editBtn = row.querySelector('.edit-btn');
    const saveBtn = row.querySelector('.save-btn');
    const cancelBtn = row.querySelector('.cancel-btn');
    
    display.classList.add('hidden');
    input.classList.remove('hidden');
    editBtn.classList.add('hidden');
    saveBtn.classList.remove('hidden');
    cancelBtn.classList.remove('hidden');
};

window.saveStock = function(id) {
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const row = document.querySelector(`tr:has(button[onclick="saveStock('${id}')"])`).closest('tr');
        const input = row.querySelector('.quantity-input');
        const newQuantity = parseInt(input.value);
        
        if (newQuantity >= 0) {
            const updatedStock = appState.stock.map(item => 
                item.id === id ? { ...item, quantity: newQuantity } : item
            );
            updateState('stock', updatedStock);
            addNotification('Stock mis à jour', 'success');
        }
        
        // Reset UI
        cancelEdit(id);
    });
};

window.cancelEdit = function(id) {
    const row = document.querySelector(`tr:has(button[onclick="cancelEdit('${id}')"])`).closest('tr');
    const display = row.querySelector('.quantity-display');
    const input = row.querySelector('.quantity-input');
    const editBtn = row.querySelector('.edit-btn');
    const saveBtn = row.querySelector('.save-btn');
    const cancelBtn = row.querySelector('.cancel-btn');
    
    display.classList.remove('hidden');
    input.classList.add('hidden');
    editBtn.classList.remove('hidden');
    saveBtn.classList.add('hidden');
    cancelBtn.classList.add('hidden');
    
    // Reset value
    input.value = display.textContent.trim();
};

window.deleteStock = function(id) {
    if (confirm('Supprimer cet article du stock ?')) {
        import('../app.js').then(({ appState, updateState, addNotification }) => {
            const updatedStock = appState.stock.filter(item => item.id !== id);
            updateState('stock', updatedStock);
            addNotification('Article supprimé du stock', 'info');
        });
    }
};