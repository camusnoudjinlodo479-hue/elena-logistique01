// data.js
export const INITIAL_DATA = {
    machineId: 'ELENA-XK7J-2847',
    config: {
        ifu: '',
        companyName: 'ELENA Logistique',
        supervisor: 'Justin',
        isActive: false,
        licenseKey: null,
        expiryDate: null,
        settings: {
            lowStockThreshold: 10,
            expiryWarningDays: 30,
            autoBackup: true
        }
    },
    masterRegistry: [
        { 
            key: '0000000000000000', 
            clientId: 'Justin (Propriétaire)', 
            expiryDate: '2099-12-31', 
            machineId: null, 
            durationDays: 30000, 
            status: 'Active',
            createdAt: new Date().toISOString()
        }
    ],
    beverages: [
        { 
            id: 'b1', 
            name: 'Castel Beer 33cl', 
            brand: 'BéBé', 
            category: 'Bière', 
            price: 500,
            unit: 'Bouteille',
            isFragile: true, 
            requiresConsigne: true, 
            consignePrice: 100
        },
        { 
            id: 'b2', 
            name: 'Gazelle 65cl', 
            brand: 'BéBé', 
            category: 'Bière', 
            price: 800,
            unit: 'Bouteille',
            isFragile: true, 
            requiresConsigne: true, 
            consignePrice: 200
        },
        { 
            id: 'b3', 
            name: 'Youki Cocktail 50cl', 
            brand: 'Youki', 
            category: 'Soda', 
            price: 400,
            unit: 'Bouteille',
            isFragile: false, 
            requiresConsigne: true, 
            consignePrice: 150
        }
    ],
    stock: [
        { 
            id: 's1', 
            beverageId: 'b1', 
            lotNumber: 'LOT-24-C01', 
            expiryDate: '2025-12-31', 
            quantity: 50, 
            unit: 'Caisse x24', 
            slotId: 'S-1', 
            receivedDate: new Date().toISOString(),
            supplier: 'Brasseries du Bénin'
        },
        { 
            id: 's2', 
            beverageId: 'b2', 
            lotNumber: 'LOT-24-G08', 
            expiryDate: '2025-06-15', 
            quantity: 120, 
            unit: 'Caisse x12', 
            slotId: 'S-3', 
            receivedDate: new Date().toISOString(),
            supplier: 'Brasseries du Bénin'
        }
    ],
    transactions: [],
    breakageLogs: []
};

// Fonction pour sauvegarder dans localStorage
export function saveData(key, data) {
    localStorage.setItem(`elena_${key}`, JSON.stringify(data));
}

export function loadData(key, defaultValue) {
    const saved = localStorage.getItem(`elena_${key}`);
    return saved ? JSON.parse(saved) : defaultValue;
}