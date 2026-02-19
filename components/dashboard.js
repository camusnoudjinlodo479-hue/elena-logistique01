// components/dashboard.js
export function renderDashboard(state) {
    const totalStock = state.stock.reduce((acc, curr) => acc + curr.quantity, 0);
    const totalBreakage = state.breakageLogs.reduce((acc, curr) => acc + curr.quantity, 0);
    const breakageValue = state.breakageLogs.reduce((acc, curr) => acc + curr.cost, 0);
    
    const todayTransactions = state.transactions.filter(t => 
        new Date(t.date).toDateString() === new Date().toDateString()
    );

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
    };

    return `
    <div class="space-y-8">
        <!-- Panel de Contrôle Master -->
        <div class="gradient-bg rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div class="relative z-10">
                <p class="text-sm font-medium opacity-80 mb-2">Panel de Contrôle Master</p>
                <h1 class="text-3xl font-bold mb-2">Bonjour ${state.config.supervisor.split(' ')[0]}</h1>
                <p class="text-lg opacity-90">Votre entrepôt est sous contrôle.</p>
                <p class="text-lg opacity-90">Aucune alerte majeure aujourd'hui.</p>
            </div>
        </div>

        <!-- Date et statistiques -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Carte Date -->
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">DATE DU DÉPART</p>
                <div class="flex items-start space-x-4">
                    <div>
                        <p class="text-sm text-gray-500">${new Date().toLocaleDateString('fr-FR', { weekday: 'long' })}</p>
                        <p class="text-5xl font-bold text-gray-800 my-1">${new Date().getDate()}</p>
                        <p class="text-lg font-medium text-gray-600">${new Date().toLocaleDateString('fr-FR', { month: 'long' })}</p>
                        <p class="text-sm text-gray-500">${new Date().getFullYear()}</p>
                    </div>
                    <div class="flex-1 text-right">
                        <div class="bg-green-100 text-green-600 px-4 py-2 rounded-xl text-sm font-bold mb-3 inline-block">
                            STABLE
                        </div>
                        <div class="bg-blue-100 text-blue-600 px-4 py-2 rounded-xl text-sm font-bold mb-2 inline-block">
                            PICKING ${todayTransactions.length}
                        </div>
                        <p class="text-xs text-gray-500">TRAITES OPTIMISÉS</p>
                    </div>
                </div>
            </div>

            <!-- KPI Stock -->
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-blue-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                        </svg>
                    </div>
                    <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                </div>
                <p class="text-sm text-gray-500 mb-1">Stock Total</p>
                <p class="text-3xl font-bold text-gray-800">${totalStock.toLocaleString()}</p>
                <p class="text-xs text-gray-400 mt-2">Unités en entrepôt</p>
            </div>

            <!-- KPI Pertes -->
            <div class="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="bg-purple-100 p-3 rounded-xl">
                        <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                        </svg>
                    </div>
                    <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                </div>
                <p class="text-sm text-gray-500 mb-1">Valeur Pertes</p>
                <p class="text-3xl font-bold text-gray-800">${formatMoney(breakageValue)}</p>
                <p class="text-xs text-gray-400 mt-2">${totalBreakage} blles cassées</p>
            </div>
        </div>

        <!-- Flux de Marchandises -->
        ${state.stock.length > 0 ? `
        <div class="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
            <div class="flex items-center justify-between mb-8">
                <h3 class="text-xl font-bold text-gray-800 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                    Flux de Marchandises
                </h3>
                <button class="text-blue-600 font-medium text-sm hover:underline">
                    Voir tout l'historique
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${state.stock.slice(-3).reverse().map(item => {
                    const beverage = state.beverages.find(b => b.id === item.beverageId);
                    return `
                    <div class="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all">
                        <div class="flex items-center space-x-4 mb-4">
                            <div class="w-14 h-14 bg-white text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-sm border border-gray-100">
                                +${item.quantity}
                            </div>
                            <div>
                                <p class="font-bold text-gray-800">Entrée Lot ${item.lotNumber}</p>
                                <p class="text-xs text-gray-500">${new Date(item.receivedDate).toLocaleDateString('fr-FR')}</p>
                            </div>
                        </div>
                        <div class="flex items-center justify-between pt-4 border-t border-gray-200">
                            <span class="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold">
                                Slot ${item.slotId}
                            </span>
                            <span class="text-xs text-gray-400">${beverage?.brand || 'Inconnu'}</span>
                        </div>
                    </div>
                    `;
                }).join('')}
            </div>
        </div>
        ` : `
        <div class="bg-white p-20 rounded-3xl border border-gray-200 shadow-sm text-center">
            <svg class="w-24 h-24 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
            </svg>
            <h3 class="text-2xl font-bold text-gray-400">Aucun produit en rayon</h3>
            <p class="text-gray-400 max-w-sm mx-auto mt-4">Justin, rendez-vous dans la section "Catalogue" pour initialiser vos références.</p>
        </div>
        `}
    </div>
    `;
}