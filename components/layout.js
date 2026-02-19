// components/layout.js
export function renderLayout(state) {
    const menuItems = [
        { id: 'dashboard', label: 'Tableau de bord', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { id: 'catalog', label: 'Catalogue', icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4' },
        { id: 'inventory', label: 'Inventaire', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { id: 'reception', label: 'Réception', icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4' },
        { id: 'picking', label: 'Préparation', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
        { id: 'transactions', label: 'Transactions', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
        { id: 'consignes', label: 'Consignes', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' }
    ];

    if (state.config.licenseKey === '0000000000000000') {
        menuItems.push({ id: 'superadmin', label: 'Console Master', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' });
    }
    
    menuItems.push({ id: 'settings', label: 'Paramètres', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' });

    const unreadCount = state.notifications.filter(n => !n.read).length;

    return `
    <div class="flex min-h-screen">
        <!-- Sidebar -->
        <div class="w-72 bg-white shadow-2xl flex flex-col border-r border-gray-100">
            <!-- Logo -->
            <div class="p-4 flex items-center justify-between border-b border-gray-100">
                <div class="flex items-center space-x-2">
                    <div class="gradient-bg p-2 rounded-lg">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                        </svg>
                    </div>
                    <span class="font-bold text-xl gradient-text">ELENA</span>
                    <span class="text-xs text-gray-400 ml-1">LOCALISATION</span>
                </div>
            </div>

            <!-- Navigation -->
            <div class="flex-1 overflow-y-auto py-6 px-3">
                <div class="px-4 mb-4">
                    <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">ADMINISTRATION</p>
                </div>
                
                <nav class="space-y-1 mb-6">
                    ${menuItems.filter(item => item.id === 'superadmin').map(item => `
                        <button data-view="${item.id}" class="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-100 transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${item.icon}"></path>
                            </svg>
                            <span class="text-sm font-medium">- ${item.label}</span>
                        </button>
                    `).join('')}
                </nav>

                <div class="px-4 mt-2 mb-4">
                    <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">NAVIGATION</p>
                </div>

                <nav class="space-y-1">
                    ${menuItems.filter(item => item.id !== 'superadmin' && item.id !== 'settings').map(item => `
                        <button data-view="${item.id}" class="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl ${state.activeView === item.id ? 'gradient-bg text-white shadow-lg' : 'text-gray-600 hover:bg-gray-100'} transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${item.icon}"></path>
                            </svg>
                            <span class="text-sm font-medium">${item.id === 'catalog' ? '+' : '-'} ${item.label}</span>
                        </button>
                    `).join('')}
                </nav>

                <nav class="space-y-1 mt-6">
                    ${menuItems.filter(item => item.id === 'settings').map(item => `
                        <button data-view="${item.id}" class="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl ${state.activeView === item.id ? 'gradient-bg text-white shadow-lg' : 'text-gray-600 hover:bg-gray-100'} transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${item.icon}"></path>
                            </svg>
                            <span class="text-sm font-medium">${item.label}</span>
                        </button>
                    `).join('')}
                </nav>
            </div>

            <!-- Informations utilisateur -->
            <div class="border-t border-gray-100 p-4">
                <!-- Panel de contrôle -->
                <div class="gradient-bg rounded-xl p-4 text-white mb-4">
                    <p class="text-xs font-medium opacity-80 mb-1">Panel de Contrôle Master</p>
                    <p class="text-lg font-bold">Bonjour ${state.config.supervisor.split(' ')[0]}</p>
                    <p class="text-xs opacity-90 mt-1">Votre entrepôt est sous contrôle.</p>
                    <p class="text-xs opacity-90">Aucune alerte majeure aujourd'hui.</p>
                </div>

                <!-- Date et statut -->
                <div class="bg-gray-50 rounded-xl p-4">
                    <div class="flex items-start justify-between">
                        <div>
                            <p class="text-xs text-gray-500 uppercase tracking-wider">DATE DU DÉPART</p>
                            <div class="mt-1">
                                <p class="text-xs text-gray-400">${new Date().toLocaleDateString('fr-FR', { weekday: 'long' })}</p>
                                <p class="text-2xl font-bold text-gray-800">${new Date().getDate()}</p>
                                <p class="text-sm font-medium text-gray-600">${new Date().toLocaleDateString('fr-FR', { month: 'long' })}</p>
                                <p class="text-xs text-gray-500">${new Date().getFullYear()}</p>
                            </div>
                        </div>
                        
                        <div class="text-right">
                            <div class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold mb-2 inline-block">
                                STABLE
                            </div>
                            <div class="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold mb-2 inline-block">
                                PICKING 3
                            </div>
                            <p class="text-xs text-gray-400">TRAITES OPTIMISÉS</p>
                        </div>
                    </div>

                    <div class="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span class="text-xs font-medium text-gray-600">CONNECTÉ</span>
                        </div>
                        ${unreadCount > 0 ? `
                            <span class="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                ${unreadCount}
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>

        <!-- Contenu principal -->
        <div class="flex-1 overflow-auto p-8">
            <div id="main-content" class="space-y-8">
                <!-- Le contenu sera injecté ici -->
            </div>
        </div>
    </div>
    `;
}