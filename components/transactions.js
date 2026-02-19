// components/transactions.js
export function renderTransactions(state) {
    const formatMoney = (amount) => {
        return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
    };

    const totalCA = state.transactions.reduce((acc, t) => acc + t.totalAmount, 0);
    const totalPaid = state.transactions.reduce((acc, t) => acc + t.amountPaid, 0);
    const totalDues = totalCA - totalPaid;

    const getStatusIcon = (status) => {
        switch(status) {
            case 'PAID': return 'text-green-500';
            case 'PENDING': return 'text-yellow-500';
            case 'PARTIAL': return 'text-blue-500';
            default: return 'text-gray-500';
        }
    };

    const getStatusText = (status) => {
        switch(status) {
            case 'PAID': return 'Payé';
            case 'PENDING': return 'En attente';
            case 'PARTIAL': return 'Partiel';
            default: return status;
        }
    };

    const getStatusClass = (status) => {
        switch(status) {
            case 'PAID': return 'bg-green-50 text-green-700 border-green-200';
            case 'PENDING': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
            case 'PARTIAL': return 'bg-blue-50 text-blue-700 border-blue-200';
            default: return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    return `
    <div class="space-y-8">
        <!-- En-tête -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Transactions</h2>
                    <p class="text-blue-100">Suivez et gérez toutes vos ventes</p>
                </div>
                <svg class="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
            </div>
        </div>

        <!-- Résumé financier -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-blue-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Chiffre d'affaires</p>
                <p class="text-2xl font-bold text-gray-800">${formatMoney(totalCA)}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-green-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Total encaissé</p>
                <p class="text-2xl font-bold text-green-600">${formatMoney(totalPaid)}</p>
            </div>

            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-red-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="text-sm text-gray-500 mb-1">Dettes clients</p>
                <p class="text-2xl font-bold text-red-600">${formatMoney(totalDues)}</p>
            </div>
        </div>

        <!-- Barre de recherche et filtres -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-4">
            <div class="flex flex-col md:flex-row gap-4">
                <div class="flex-1 relative">
                    <svg class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                    <input type="text" id="transactionSearch" placeholder="Rechercher un client ou une facture..." 
                           onkeyup="filterTransactions()"
                           class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                </div>
                <select id="statusFilter" onchange="filterTransactions()" class="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    <option value="all">Tous les statuts</option>
                    <option value="PAID">Payé</option>
                    <option value="PENDING">En attente</option>
                    <option value="PARTIAL">Partiel</option>
                </select>
                <button onclick="exportTransactions()" class="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                    </svg>
                    <span>Exporter</span>
                </button>
            </div>
        </div>

        <!-- Tableau des transactions -->
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <table class="w-full">
                <thead class="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Facture</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Client</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                        <th class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Montant</th>
                        <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase">Statut</th>
                        <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody id="transactionTableBody" class="divide-y divide-gray-100">
                    ${state.transactions.map(t => `
                        <tr class="hover:bg-gray-50 transition-colors transaction-row" 
                            data-id="${t.id.toLowerCase()}"
                            data-client="${t.clientName.toLowerCase()}"
                            data-status="${t.status}">
                            <td class="px-6 py-4">
                                <span class="font-mono text-sm font-bold text-blue-600">${t.id}</span>
                            </td>
                            <td class="px-6 py-4">
                                <p class="font-medium text-gray-800">${t.clientName}</p>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center space-x-2 text-gray-600">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    <span class="text-sm">${new Date(t.date).toLocaleDateString('fr-FR')}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <p class="font-bold text-gray-800">${formatMoney(t.totalAmount)}</p>
                                ${t.totalAmount > t.amountPaid ? `
                                    <p class="text-xs text-red-500">Dû: ${formatMoney(t.totalAmount - t.amountPaid)}</p>
                                ` : ''}
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex justify-center">
                                    <span class="px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 border ${getStatusClass(t.status)}">
                                        <span class="w-2 h-2 rounded-full ${getStatusIcon(t.status)}"></span>
                                        <span>${getStatusText(t.status)}</span>
                                    </span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-center space-x-2">
                                    <button onclick='viewTransaction(${JSON.stringify(t).replace(/'/g, "\\'")})' 
                                            class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Voir détails">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                    </button>
                                    <button onclick='deleteTransaction("${t.id}")' 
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
                    ${state.transactions.length === 0 ? `
                        <tr>
                            <td colspan="6" class="px-6 py-20 text-center text-gray-400">
                                <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                <p class="text-lg font-medium">Aucune transaction</p>
                            </td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>
    </div>

    <!-- Modal de détails de transaction -->
    <div id="transactionModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm hidden items-center justify-center p-4 z-50">
        <div class="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            <div class="gradient-bg p-6 text-white">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold">Détails de la transaction</h3>
                    <button onclick="hideTransactionModal()" class="p-2 hover:bg-white/20 rounded-lg transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div id="transactionDetails" class="p-6 overflow-y-auto max-h-[70vh]">
                <!-- Les détails seront injectés ici -->
            </div>
        </div>
    </div>
    `;
}

// Fonctions globales pour les transactions
window.filterTransactions = function() {
    const search = document.getElementById('transactionSearch').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    const rows = document.querySelectorAll('.transaction-row');
    
    rows.forEach(row => {
        const id = row.dataset.id;
        const client = row.dataset.client;
        const status = row.dataset.status;
        
        const matchesSearch = id.includes(search) || client.includes(search);
        const matchesStatus = statusFilter === 'all' || status === statusFilter;
        
        if (matchesSearch && matchesStatus) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
};

window.viewTransaction = function(transaction) {
    const formatMoney = (amount) => {
        return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
    };

    const details = `
    <div class="space-y-6">
        <div class="grid grid-cols-2 gap-4">
            <div>
                <p class="text-xs text-gray-400">N° Facture</p>
                <p class="font-mono font-bold text-blue-600">${transaction.id}</p>
            </div>
            <div>
                <p class="text-xs text-gray-400">Date</p>
                <p class="font-medium">${new Date(transaction.date).toLocaleString('fr-FR')}</p>
            </div>
            <div>
                <p class="text-xs text-gray-400">Client</p>
                <p class="font-medium">${transaction.clientName}</p>
            </div>
            <div>
                <p class="text-xs text-gray-400">Paiement</p>
                <p class="font-medium">${transaction.paymentMethod}</p>
            </div>
        </div>

        <div>
            <h4 class="font-semibold text-gray-700 mb-3">Articles</h4>
            <div class="bg-gray-50 rounded-xl p-4 space-y-3">
                ${transaction.items.map(item => `
                    <div class="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
                        <div>
                            <p class="font-medium text-gray-800">${item.productName}</p>
                            <p class="text-xs text-gray-400">Quantité: ${item.quantity}</p>
                        </div>
                        <p class="font-bold text-blue-600">${formatMoney(item.total)}</p>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="gradient-bg p-6 rounded-xl text-white">
            <div class="flex justify-between items-center">
                <span class="text-lg">Total</span>
                <span class="text-2xl font-bold">${formatMoney(transaction.totalAmount)}</span>
            </div>
        </div>
    </div>
    `;
    
    document.getElementById('transactionDetails').innerHTML = details;
    document.getElementById('transactionModal').classList.remove('hidden');
    document.getElementById('transactionModal').classList.add('flex');
};

window.hideTransactionModal = function() {
    document.getElementById('transactionModal').classList.add('hidden');
    document.getElementById('transactionModal').classList.remove('flex');
};

window.deleteTransaction = function(id) {
    if (confirm('Supprimer cette transaction ?')) {
        import('../app.js').then(({ appState, updateState, addNotification }) => {
            const updatedTransactions = appState.transactions.filter(t => t.id !== id);
            updateState('transactions', updatedTransactions);
            addNotification('Transaction supprimée', 'info');
        });
    }
};

window.exportTransactions = function() {
    import('../app.js').then(({ appState }) => {
        const data = JSON.stringify(appState.transactions, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transactions_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
    });
};