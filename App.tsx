
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Users, 
  HandCoins, 
  Package, 
  BarChart3, 
  Settings, 
  Plus, 
  Moon, 
  Sun,
  Menu,
  X
} from 'lucide-react';
import { View, AppState, Transaction, Debt, InventoryItem } from './types';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import DebtTracker from './components/DebtTracker';
import InventoryTracker from './components/InventoryTracker';
import Reports from './components/Reports';
import TransactionForm from './components/TransactionForm';
import SettingsView from './components/SettingsView';

const STORAGE_KEY = 'cashpilot_data_v1';

const App: React.FC = () => {
  const [view, setView] = useState<View>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      transactions: [],
      debts: [],
      inventory: [],
      theme: 'light',
      businessName: 'My Ghana Shop'
    };
  });

  // Persist state to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newT = { ...t, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, transactions: [newT, ...prev.transactions] }));
    setShowAddModal(false);
  };

  const addDebt = (d: Omit<Debt, 'id' | 'isPaid'>) => {
    const newD = { ...d, id: Math.random().toString(36).substr(2, 9), isPaid: false };
    setState(prev => ({ ...prev, debts: [newD, ...prev.debts] }));
  };

  const updateDebt = (id: string, isPaid: boolean) => {
    setState(prev => ({
      ...prev,
      debts: prev.debts.map(d => d.id === id ? { ...d, isPaid } : d)
    }));
  };

  const addInventory = (item: Omit<InventoryItem, 'id'>) => {
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, inventory: [newItem, ...prev.inventory] }));
  };

  const updateInventoryQuantity = (id: string, delta: number) => {
    setState(prev => ({
      ...prev,
      inventory: prev.inventory.map(item => 
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      )
    }));
  };

  const deleteTransaction = (id: string) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== id)
    }));
  };

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const NavItem = ({ icon: Icon, label, target }: { icon: any, label: string, target: View }) => (
    <button
      onClick={() => { setView(target); setIsSidebarOpen(false); }}
      className={`flex items-center space-x-3 w-full p-4 rounded-xl transition-all ${
        view === target 
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' 
          : 'text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={24} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD': return <Dashboard state={state} onNavigate={setView} />;
      case 'TRANSACTIONS': return <TransactionList transactions={state.transactions} onDelete={deleteTransaction} />;
      case 'DEBTS': return <DebtTracker type="DEBTOR" debts={state.debts.filter(d => d.type === 'DEBTOR')} onUpdate={updateDebt} onAdd={addDebt} />;
      case 'CREDITORS': return <DebtTracker type="CREDITOR" debts={state.debts.filter(d => d.type === 'CREDITOR')} onUpdate={updateDebt} onAdd={addDebt} />;
      case 'INVENTORY': return <InventoryTracker inventory={state.inventory} onAdd={addInventory} onUpdateQty={updateInventoryQuantity} />;
      case 'REPORTS': return <Reports state={state} />;
      case 'SETTINGS': return <SettingsView state={state} setState={setState} />;
      default: return <Dashboard state={state} onNavigate={setView} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${state.theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-600 dark:text-gray-300">
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold text-emerald-600 tracking-tight">CashPilot</h1>
        </div>
        <div className="flex items-center space-x-2">
           <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            {state.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-600 font-bold">
            {state.businessName.charAt(0)}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-24 overflow-x-hidden">
        <div className="max-w-md mx-auto px-4 py-6">
          {renderView()}
        </div>
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Plus size={32} strokeWidth={3} />
      </button>

      {/* Bottom Navigation (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around items-center h-16 px-2 z-50">
        <button onClick={() => setView('DASHBOARD')} className={`flex flex-col items-center flex-1 py-1 ${view === 'DASHBOARD' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <LayoutDashboard size={20} />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </button>
        <button onClick={() => setView('TRANSACTIONS')} className={`flex flex-col items-center flex-1 py-1 ${view === 'TRANSACTIONS' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <ArrowLeftRight size={20} />
          <span className="text-[10px] mt-1 font-medium">Cash</span>
        </button>
        <button onClick={() => setView('DEBTS')} className={`flex flex-col items-center flex-1 py-1 ${view === 'DEBTS' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <Users size={20} />
          <span className="text-[10px] mt-1 font-medium">Debtors</span>
        </button>
        <button onClick={() => setView('REPORTS')} className={`flex flex-col items-center flex-1 py-1 ${view === 'REPORTS' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <BarChart3 size={20} />
          <span className="text-[10px] mt-1 font-medium">Reports</span>
        </button>
      </nav>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex" onClick={() => setIsSidebarOpen(false)}>
          <aside className="w-72 bg-white dark:bg-gray-900 h-full p-6 shadow-2xl animate-in slide-in-from-left duration-200" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-emerald-600">Menu</h2>
              <button onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
            </div>
            <div className="space-y-2">
              <NavItem icon={LayoutDashboard} label="Dashboard" target="DASHBOARD" />
              <NavItem icon={ArrowLeftRight} label="Cash Log" target="TRANSACTIONS" />
              <NavItem icon={Users} label="Debtors (Owe Me)" target="DEBTS" />
              <NavItem icon={HandCoins} label="Creditors (I Owe)" target="CREDITORS" />
              <NavItem icon={Package} label="Inventory" target="INVENTORY" />
              <NavItem icon={BarChart3} label="Reports" target="REPORTS" />
              <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                <NavItem icon={Settings} label="Settings" target="SETTINGS" />
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">New Transaction</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2"><X size={24} /></button>
            </div>
            <TransactionForm onSubmit={addTransaction} onCancel={() => setShowAddModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
