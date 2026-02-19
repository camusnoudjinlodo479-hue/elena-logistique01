// components/picking.js
export function renderPicking(state) {
    const availableItems = state.stock
        .filter(item => item.quantity > 0)
        .map(item => {
            const beverage = state.beverages.find(b => b.id === item.beverageId);
            return {
                ...item,
                productName: beverage?.name || 'Produit inconnu',
                price: beverage?.price || 0,
                brand: beverage?.brand || ''
            };
        });

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Préparation de commandes</h2>
                    <p class="text-blue-100">Sélectionnez les articles et créez la facture</p>
                </div>
                <div class="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Barre de recherche -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-4">
            <div class="relative">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input type="text" id="pickingSearch" placeholder="Rechercher un produit..." 
                       onkeyup="filterPickingItems()"
                       class="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                <button class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
                    </svg>
                </button>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Liste des articles disponibles -->
            <div class="lg:col-span-2 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold text-gray-700">
                        Articles disponibles (${availableItems.length})
                    </h3>
                    <button onclick="clearSelection()" id="clearSelectionBtn" 
                            class="text-sm text-red-600 hover:text-red-700 hidden">
                        Vider la sélection
                    </button>
                </div>

                <div id="availableItems" class="space-y-3">
                    ${availableItems.map(item => `
                        <div class="bg-white p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all picking-item"
                             data-id="${item.id}"
                             data-name="${item.productName.toLowerCase()}"
                             data-brand="${item.brand.toLowerCase()}">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center space-x-4">
                                    <div class="w-14 h-14 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center text-blue-600 border-2 border-blue-100 font-bold text-xl">
                                        ${item.slotId.split('-')[0]}
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">${item.productName}</h4>
                                        <div class="flex items-center space-x-3 mt-2">
                                            <span class="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                                                Stock: ${item.quantity}
                                            </span>
                                            <span class="text-xs bg-blue-100 px-2 py-1 rounded-full text-blue-600">
                                                ${item.slotId}
                                            </span>
                                            ${item.brand ? `
                                                <span class="text-xs bg-purple-100 px-2 py-1 rounded-full text-purple-600">
                                                    ${item.brand}
                                                </span>
                                            ` : ''}
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="flex items-center space-x-4">
                                    <span class="font-bold text-xl text-blue-600">
                                        ${item.price.toLocaleString()} F
                                    </span>
                                    
                                    <button onclick="addToCart('${item.id}')" 
                                            class="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold">
                                        Ajouter
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                    
                    ${availableItems.length === 0 ? `
                        <div class="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center">
                            <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                            </svg>
                            <p class="text-gray-400">Aucun article disponible</p>
                        </div>
                    ` : ''}
                </div>
            </div>

            <!-- Panier / Résumé de la commande -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 sticky top-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center">
                        <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                        Commande en cours
                    </h3>

                    <div id="cartItems" class="space-y-3 mb-6 max-h-64 overflow-y-auto">
                        <!-- Les articles sélectionnés apparaîtront ici -->
                    </div>

                    <div id="emptyCart" class="text-center py-8">
                        <svg class="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                        <p class="text-gray-400">Aucun article sélectionné</p>
                    </div>

                    <div id="cartSummary" class="border-t border-gray-200 pt-4 space-y-3 hidden">
                        <div class="flex justify-between text-lg">
                            <span class="text-gray-600">Sous-total</span>
                            <span id="subtotal" class="font-bold text-gray-800">0 F</span>
                        </div>
                        <div class="flex justify-between text-lg font-bold">
                            <span class="text-gray-800">Total</span>
                            <span id="total" class="text-2xl text-blue-600">0 F</span>
                        </div>
                    </div>

                    <button onclick="showCheckoutModal()" id="checkoutBtn" 
                            class="w-full mt-6 py-4 gradient-bg text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg hidden">
                        Finaliser la commande
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de facturation -->
    <div id="checkoutModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center p-4 z-50">
        <div class="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div class="gradient-bg p-6 text-white">
                <div class="flex justify-between items-center">
                    <div>
                        <h3 class="text-2xl font-bold flex items-center">
                            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            Facture <span id="invoiceId"></span>
                        </h3>
                        <p id="invoiceDate" class="text-blue-100 mt-1"></p>
                    </div>
                    <button onclick="hideCheckoutModal()" class="p-2 hover:bg-white/20 rounded-xl transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <div class="p-6 max-h-[70vh] overflow-y-auto">
                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Client</label>
                    <input type="text" id="clientName" placeholder="Nom du client"
                           class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                </div>

                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mode de paiement</label>
                    <select id="paymentMethod" class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="Espèces">Espèces</option>
                        <option value="Carte bancaire">Carte bancaire</option>
                        <option value="Mobile Money">Mobile Money</option>
                    </select>
                </div>

                <div class="mb-6">
                    <h4 class="font-semibold text-gray-700 mb-3">Articles</h4>
                    <div id="invoiceItems" class="bg-gray-50 rounded-xl p-4 space-y-3">
                        <!-- Les articles de la facture -->
                    </div>
                </div>

                <div class="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl text-white">
                    <div class="flex justify-between items-center">
                        <span class="text-lg">Total à payer</span>
                        <span id="invoiceTotal" class="text-3xl font-bold">0 FCFA</span>
                    </div>
                </div>
            </div>

            <div class="p-6 bg-gray-50 border-t border-gray-200">
                <div class="flex space-x-3">
                    <button onclick="hideCheckoutModal()" 
                            class="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors">
                        Annuler
                    </button>
                    <button onclick="completeSale()" 
                            class="flex-1 px-4 py-3 gradient-bg text-white rounded-xl font-medium hover:opacity-90 transition-colors">
                        Valider la vente
                    </button>
                </div>
            </div>
        </div>
    </div>
    `;
}

// Variables globales pour le panier
window.cart = [];

// Fonctions globales pour le picking
window.filterPickingItems = function() {
    const search = document.getElementById('pickingSearch').value.toLowerCase();
    const items = document.querySelectorAll('.picking-item');
    
    items.forEach(item => {
        const name = item.dataset.name;
        const brand = item.dataset.brand;
        
        if (name.includes(search) || brand.includes(search)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
};

window.addToCart = function(itemId) {
    import('../app.js').then(({ appState }) => {
        const item = appState.stock.find(s => s.id === itemId);
        const beverage = appState.beverages.find(b => b.id === item.beverageId);
        
        const cartItem = {
            id: item.id,
            productName: beverage.name,
            price: beverage.price,
            quantity: 1,
            maxQty: item.quantity
        };
        
        const existing = window.cart.find(i => i.id === itemId);
        if (existing) {
            existing.quantity = Math.min(existing.quantity + 1, existing.maxQty);
        } else {
            window.cart.push(cartItem);
        }
        
        updateCartDisplay();
    });
};

window.removeFromCart = function(itemId) {
    window.cart = window.cart.filter(i => i.id !== itemId);
    updateCartDisplay();
};

window.updateQuantity = function(itemId, delta) {
    const item = window.cart.find(i => i.id === itemId);
    if (item) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) {
            removeFromCart(itemId);
        } else if (newQty <= item.maxQty) {
            item.quantity = newQty;
            updateCartDisplay();
        }
    }
};

function updateCartDisplay() {
    const cartContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const summary = document.getElementById('cartSummary');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const clearBtn = document.getElementById('clearSelectionBtn');
    
    if (window.cart.length === 0) {
        cartContainer.innerHTML = '';
        emptyCart.classList.remove('hidden');
        summary.classList.add('hidden');
        checkoutBtn.classList.add('hidden');
        clearBtn.classList.add('hidden');
        return;
    }
    
    emptyCart.classList.add('hidden');
    summary.classList.remove('hidden');
    checkoutBtn.classList.remove('hidden');
    clearBtn.classList.remove('hidden');
    
    let subtotal = 0;
    cartContainer.innerHTML = window.cart.map(item => {
        const total = item.price * item.quantity;
        subtotal += total;
        return `
        <div class="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
            <div>
                <p class="font-medium text-gray-800">${item.productName}</p>
                <div class="flex items-center space-x-2 mt-1">
                    <button onclick="updateQuantity('${item.id}', -1)" 
                            class="w-6 h-6 bg-red-100 text-red-600 rounded hover:bg-red-200">-</button>
                    <span class="w-8 text-center font-bold">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)" 
                            class="w-6 h-6 bg-green-100 text-green-600 rounded hover:bg-green-200">+</button>
                </div>
            </div>
            <div class="text-right">
                <p class="font-bold text-blue-600">${total.toLocaleString()} F</p>
                <button onclick="removeFromCart('${item.id}')" class="text-xs text-red-400 hover:text-red-600 mt-1">
                    Retirer
                </button>
            </div>
        </div>
        `;
    }).join('');
    
    document.getElementById('subtotal').textContent = subtotal.toLocaleString() + ' F';
    document.getElementById('total').textContent = subtotal.toLocaleString() + ' F';
}

window.clearSelection = function() {
    window.cart = [];
    updateCartDisplay();
};

window.showCheckoutModal = function() {
    if (window.cart.length === 0) return;
    
    const now = new Date();
    const invoiceId = 'FAC-' + now.getFullYear() + 
                     (now.getMonth() + 1).toString().padStart(2, '0') + 
                     now.getDate().toString().padStart(2, '0') + '-' +
                     Math.random().toString(36).substring(2, 8).toUpperCase();
    
    document.getElementById('invoiceId').textContent = invoiceId;
    document.getElementById('invoiceDate').textContent = 
        now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    let total = 0;
    const itemsHtml = window.cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
        <div class="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
            <div>
                <p class="font-medium text-gray-800">${item.productName}</p>
                <p class="text-xs text-gray-500">${item.quantity} x ${item.price.toLocaleString()} F</p>
            </div>
            <span class="font-bold text-blue-600">${itemTotal.toLocaleString()} F</span>
        </div>
        `;
    }).join('');
    
    document.getElementById('invoiceItems').innerHTML = itemsHtml;
    document.getElementById('invoiceTotal').textContent = total.toLocaleString() + ' FCFA';
    
    document.getElementById('checkoutModal').classList.remove('hidden');
    document.getElementById('checkoutModal').classList.add('flex');
};

window.hideCheckoutModal = function() {
    document.getElementById('checkoutModal').classList.add('hidden');
    document.getElementById('checkoutModal').classList.remove('flex');
};

window.completeSale = function() {
    const clientName = document.getElementById('clientName').value.trim();
    if (!clientName) {
        alert('Veuillez saisir le nom du client');
        return;
    }
    
    import('../app.js').then(({ appState, updateState, addNotification }) => {
        const now = new Date();
        const transaction = {
            id: document.getElementById('invoiceId').textContent,
            date: now.toISOString(),
            clientName: clientName,
            type: 'SALE',
            items: window.cart.map(item => ({
                id: 'item-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
                productName: item.productName,
                stockId: item.id,
                quantity: item.quantity,
                price: item.price,
                total: item.price * item.quantity
            })),
            totalAmount: window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            amountPaid: window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'PAID',
            paymentMethod: document.getElementById('paymentMethod').value,
            createdBy: appState.config.supervisor
        };
        
        // Mettre à jour le stock
        const updatedStock = appState.stock.map(item => {
            const cartItem = window.cart.find(c => c.id === item.id);
            if (cartItem) {
                return { ...item, quantity: item.quantity - cartItem.quantity };
            }
            return item;
        }).filter(item => item.quantity > 0); // Supprimer les articles avec quantité 0
        
        // Ajouter la transaction
        const updatedTransactions = [transaction, ...appState.transactions];
        
        updateState('stock', updatedStock);
        updateState('transactions', updatedTransactions);
        
        addNotification('Vente enregistrée avec succès', 'success');
        
        // Réinitialiser
        window.cart = [];
        updateCartDisplay();
        hideCheckoutModal();
        document.getElementById('clientName').value = '';
    });
};