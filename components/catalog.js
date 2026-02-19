// components/catalog.js
export function renderCatalog(state) {
    const formatMoney = (amount) => {
        return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
    };

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Catalogue</h2>
                    <p class="text-blue-100">Gérez vos références de boissons</p>
                </div>
                <button onclick="showAddProductModal()" class="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center space-x-2 shadow-lg">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                    <span>Nouveau produit</span>
                </button>
            </div>
        </div>

        <!-- Statistiques -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center space-x-4">
                    <div class="bg-blue-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                        </svg>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500">Total produits</p>
                        <p class="text-2xl font-bold text-gray-800">${state.beverages.length}</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center space-x-4">
                    <div class="bg-purple-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path>
                        </svg>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500">Catégories</p>
                        <p class="text-2xl font-bold text-gray-800">${new Set(state.beverages.map(b => b.category)).size}</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center space-x-4">
                    <div class="bg-green-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500">Marques</p>
                        <p class="text-2xl font-bold text-gray-800">${new Set(state.beverages.map(b => b.brand)).size}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Barre de recherche -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-4">
            <div class="relative">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input type="text" id="catalogSearch" placeholder="Rechercher un produit, une marque ou une catégorie..." 
                       onkeyup="filterCatalog()"
                       class="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            </div>
        </div>

        <!-- Tableau des produits -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <table class="w-full">
                <thead class="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Produit</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Marque</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Catégorie</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Prix</th>
                        <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase">Unité</th>
                        <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody id="catalogTableBody" class="divide-y divide-gray-100">
                    ${state.beverages.map(beverage => `
                        <tr class="hover:bg-gray-50 transition-colors catalog-row" 
                            data-name="${beverage.name.toLowerCase()}" 
                            data-brand="${beverage.brand.toLowerCase()}" 
                            data-category="${beverage.category.toLowerCase()}">
                            <td class="px-6 py-4 font-medium text-gray-800">${beverage.name}</td>
                            <td class="px-6 py-4 text-gray-600">${beverage.brand}</td>
                            <td class="px-6 py-4">
                                <span class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                                    ${beverage.category}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right font-bold text-gray-800">${formatMoney(beverage.price)}</td>
                            <td class="px-6 py-4 text-center text-gray-600">${beverage.unit}</td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-center space-x-2">
                                    <button onclick='editProduct(${JSON.stringify(beverage).replace(/'/g, "\\'")})' 
                                            class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Modifier">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                        </svg>
                                    </button>
                                    <button onclick='deleteProduct("${beverage.id}")' 
                                            class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Supprimer">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                    ${state.beverages.length === 0 ? `
                        <tr>
                            <td colspan="6" class="px-6 py-20 text-center text-gray-400">
                                <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                                </svg>
                                <p class="text-lg font-medium">Aucun produit dans le catalogue</p>
                                <p class="text-sm mt-2">Cliquez sur "Nouveau produit" pour commencer</p>
                            </td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>
    </div>

    <!-- Modal d'ajout/modification (caché par défaut) -->
    <div id="productModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center z-50">
        <div class="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
            <h3 id="modalTitle" class="text-2xl font-bold text-gray-800 mb-6">Nouveau produit</h3>
            <form id="productForm" onsubmit="return false;">
                <input type="hidden" id="productId">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nom du produit</label>
                        <input type="text" id="productName" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Marque</label>
                        <input type="text" id="productBrand" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
                        <input type="text" id="productCategory" required
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Prix (FCFA)</label>
                        <input type="number" id="productPrice" required min="0"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Unité</label>
                        <select id="productUnit" class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="Bouteille">Bouteille</option>
                            <option value="Pack x6">Pack x6</option>
                            <option value="Caisse x12">Caisse x12</option>
                            <option value="Caisse x24">Caisse x24</option>
                            <option value="Palette">Palette</option>
                        </select>
                    </div>
                    <div class="flex items-center space-x-4">
                        <label class="flex items-center space-x-2">
                            <input type="checkbox" id="productFragile" class="w-4 h-4 text-blue-600 rounded">
                            <span class="text-sm text-gray-700">Fragile</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="checkbox" id="productConsigne" class="w-4 h-4 text-blue-600 rounded">
                            <span class="text-sm text-gray-700">Avec consigne</span>
                        </label>
                    </div>
                    <div id="consignePriceContainer" class="hidden">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Prix consigne</label>
                        <input type="number" id="productConsignePrice" min="0"
                               class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>
                    <div class="flex space-x-3 pt-4">
                        <button type="button" onclick="saveProduct()"
                                class="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                            Enregistrer
                        </button>
                        <button type="button" onclick="hideProductModal()"
                                class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                            Annuler
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    `;
}

// Fonctions globales pour le catalogue
window.filterCatalog = function() {
    const search = document.getElementById('catalogSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.catalog-row');
    
    rows.forEach(row => {
        const name = row.dataset.name;
        const brand = row.dataset-brand;
        const category = row.dataset.category;
        
        if (name.includes(search) || brand.includes(search) || category.includes(search)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
};

window.showAddProductModal = function() {
    document.getElementById('modalTitle').textContent = 'Nouveau produit';
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productBrand').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productUnit').value = 'Bouteille';
    document.getElementById('productFragile').checked = false;
    document.getElementById('productConsigne').checked = false;
    document.getElementById('productConsignePrice').value = '';
    document.getElementById('consignePriceContainer').classList.add('hidden');
    document.getElementById('productModal').classList.remove('hidden');
    document.getElementById('productModal').classList.add('flex');
};

window.hideProductModal = function() {
    document.getElementById('productModal').classList.add('hidden');
    document.getElementById('productModal').classList.remove('flex');
};

// Gérer l'affichage du champ consigne
document.addEventListener('change', function(e) {
    if (e.target.id === 'productConsigne') {
        const container = document.getElementById('consignePriceContainer');
        if (e.target.checked) {
            container.classList.remove('hidden');
        } else {
            container.classList.add('hidden');
        }
    }
});

window.editProduct = function(product) {
    document.getElementById('modalTitle').textContent = 'Modifier le produit';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productBrand').value = product.brand;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productUnit').value = product.unit;
    document.getElementById('productFragile').checked = product.isFragile;
    document.getElementById('productConsigne').checked = product.requiresConsigne;
    document.getElementById('productConsignePrice').value = product.consignePrice || '';
    
    if (product.requiresConsigne) {
        document.getElementById('consignePriceContainer').classList.remove('hidden');
    } else {
        document.getElementById('consignePriceContainer').classList.add('hidden');
    }
    
    document.getElementById('productModal').classList.remove('hidden');
    document.getElementById('productModal').classList.add('flex');
};

window.saveProduct = function() {
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const id = document.getElementById('productId').value;
        const product = {
            id: id || 'p' + Date.now(),
            name: document.getElementById('productName').value,
            brand: document.getElementById('productBrand').value,
            category: document.getElementById('productCategory').value,
            price: parseInt(document.getElementById('productPrice').value),
            unit: document.getElementById('productUnit').value,
            isFragile: document.getElementById('productFragile').checked,
            requiresConsigne: document.getElementById('productConsigne').checked,
            consignePrice: document.getElementById('productConsigne').checked ? 
                          parseInt(document.getElementById('productConsignePrice').value) : undefined
        };

        if (id) {
            // Modification
            const updatedBeverages = appState.beverages.map(b => 
                b.id === id ? product : b
            );
            updateState('beverages', updatedBeverages);
            addNotification('Produit modifié avec succès', 'success');
        } else {
            // Ajout
            updateState('beverages', [...appState.beverages, product]);
            addNotification('Produit ajouté avec succès', 'success');
        }
        
        hideProductModal();
    });
};

window.deleteProduct = function(id) {
    if (confirm('Supprimer ce produit ?')) {
        import('../app.js').then(({ appState, updateState, addNotification }) => {
            const updatedBeverages = appState.beverages.filter(b => b.id !== id);
            updateState('beverages', updatedBeverages);
            addNotification('Produit supprimé', 'info');
        });
    }
};