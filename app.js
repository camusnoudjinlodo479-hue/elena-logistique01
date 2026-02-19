import { INITIAL_DATA, loadData, saveData } from './data.js';
import { renderActivation } from './components/activation.js';
import { renderLayout } from './components/layout.js';
import { renderDashboard } from './components/dashboard.js';
import { renderCatalog } from './components/catalog.js';
import { renderInventory } from './components/inventory.js';
import { renderPicking } from './components/picking.js';
import { renderTransactions } from './components/transactions.js';
import { renderReception } from './components/reception.js';
import { renderConsignes } from './components/consignes.js';
import { renderSettings } from './components/settings.js';
import { renderSuperAdmin } from './components/superadmin.js';

// État global de l'application
export const appState = {
    config: loadData('config', INITIAL_DATA.config),
    masterRegistry: loadData('master_registry', INITIAL_DATA.masterRegistry),
    beverages: loadData('beverages', INITIAL_DATA.beverages),
    stock: loadData('stock', INITIAL_DATA.stock),
    transactions: loadData('transactions', []),
    breakageLogs: loadData('breakage', []),
    backupHistory: loadData('backups', []),
    activeView: 'dashboard',
    notifications: [],
    isLoading: false
};

// Fonctions de mise à jour
export function updateState(key, value) {
    appState[key] = value;
    saveData(key, value);
    render();
}

export function addNotification(message, type = 'info') {
    const notification = {
        id: Date.now().toString(),
        message,
        type,
        read: false,
        timestamp: new Date().toISOString()
    };
    appState.notifications = [notification, ...appState.notifications].slice(0, 50);
    render();
}

// Rendu principal
function render() {
    const app = document.getElementById('app');
    
    // Vérifier si l'application est activée
    const now = new Date();
    const expiryDate = appState.config.expiryDate ? new Date(appState.config.expiryDate) : null;
    const isExpired = expiryDate ? expiryDate < now : true;
    
    if (!appState.config.isActive || isExpired) {
        app.innerHTML = renderActivation(appState);
        return;
    }
    
    // Afficher le layout avec la vue active
    app.innerHTML = renderLayout(appState);
    
    // Injecter la vue active dans le contenu principal
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        switch(appState.activeView) {
            case 'dashboard':
                mainContent.innerHTML = renderDashboard(appState);
                break;
            case 'catalog':
                mainContent.innerHTML = renderCatalog(appState);
                break;
            case 'inventory':
                mainContent.innerHTML = renderInventory(appState);
                break;
            case 'picking':
                mainContent.innerHTML = renderPicking(appState);
                break;
            case 'transactions':
                mainContent.innerHTML = renderTransactions(appState);
                break;
            case 'reception':
                mainContent.innerHTML = renderReception(appState);
                break;
            case 'consignes':
                mainContent.innerHTML = renderConsignes(appState);
                break;
            case 'settings':
                mainContent.innerHTML = renderSettings(appState);
                break;
            case 'superadmin':
                mainContent.innerHTML = renderSuperAdmin(appState);
                break;
        }
    }
    
    // Attacher les événements après le rendu
    attachEvents();
}

// Attacher les événements
function attachEvents() {
    // Navigation
    document.querySelectorAll('[data-view]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            appState.activeView = btn.dataset.view;
            render();
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier si c'est la première fois
    if (!localStorage.getItem('elena_initialized')) {
        Object.keys(INITIAL_DATA).forEach(key => {
            if (key !== 'machineId') {
                saveData(key, INITIAL_DATA[key]);
            }
        });
        localStorage.setItem('elena_initialized', 'true');
    }
    
    render();
});