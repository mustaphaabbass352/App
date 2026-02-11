
import React, { useMemo, useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, Wallet, BrainCircuit } from 'lucide-react';
import { AppState, View } from '../types';
import { formatCurrency, getTodayStr } from '../utils';
import { GoogleGenAI } from '@google/genai';

interface DashboardProps {
  state: AppState;
  onNavigate: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onNavigate }) => {
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const stats = useMemo(() => {
    const today = getTodayStr();
    const todayTransactions = state.transactions.filter(t => t.date === today);
    
    const todayIncome = todayTransactions
      .filter(t => t.type === 'INCOME')
      .reduce((acc, t) => acc + t.amount, 0);
      
    const todayExpense = todayTransactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, t) => acc + t.amount, 0);

    const totalDebtors = state.debts
      .filter(d => d.type === 'DEBTOR' && !d.isPaid)
      .reduce((acc, d) => acc + d.amount, 0);

    const totalCreditors = state.debts
      .filter(d => d.type === 'CREDITOR' && !d.isPaid)
      .reduce((acc, d) => acc + d.amount, 0);

    return {
      todayIncome,
      todayExpense,
      net: todayIncome - todayExpense,
      totalDebtors,
      totalCreditors
    };
  }, [state]);

  const generateInsight = async () => {
    setLoadingInsight(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `
        Act as a business advisor for a small shop in Ghana.
        Current stats:
        - Business: ${state.businessName}
        - Today's Income: ${formatCurrency(stats.todayIncome)}
        - Today's Expenses: ${formatCurrency(stats.todayExpense)}
        - Unpaid Debtors: ${formatCurrency(stats.totalDebtors)}
        - Unpaid Creditors: ${formatCurrency(stats.totalCreditors)}
        
        Provide one short (max 2 sentences), encouraging business tip or warning based on these numbers. Keep it simple and relevant to a market seller or small shop owner. Use the local context.
      `;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });
      setInsight(response.text || 'Keep tracking your daily sales to grow your business!');
    } catch (err) {
      setInsight('Monitor your debtors closely this week to maintain healthy cashflow.');
    } finally {
      setLoadingInsight(false);
    }
  };

  useEffect(() => {
    generateInsight();
  }, [stats.todayIncome]); // Refresh insight when stats change significantly

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-2">
        <h2 className="text-lg text-gray-500 dark:text-gray-400 font-medium">Akwaaba,</h2>
        <h1 className="text-3xl font-bold">{state.businessName}</h1>
      </header>

      {/* Primary Card */}
      <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl shadow-emerald-100 dark:shadow-none relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-emerald-100 text-sm font-medium mb-1">Total Cash Net (Today)</p>
          <h3 className="text-4xl font-bold mb-4">{formatCurrency(stats.net)}</h3>
          
          <div className="grid grid-cols-2 gap-4 border-t border-emerald-500/50 pt-4">
            <div>
              <p className="text-emerald-200 text-xs mb-1 uppercase tracking-wider">Income</p>
              <p className="text-lg font-bold">+{formatCurrency(stats.todayIncome)}</p>
            </div>
            <div>
              <p className="text-emerald-200 text-xs mb-1 uppercase tracking-wider">Expenses</p>
              <p className="text-lg font-bold">-{formatCurrency(stats.todayExpense)}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-[-20px] right-[-20px] opacity-10">
          <TrendingUp size={160} />
        </div>
      </div>

      {/* AI Smart Tip */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-2xl p-4 flex gap-4">
        <div className="bg-blue-500 p-2 rounded-xl h-fit text-white">
          <BrainCircuit size={20} />
        </div>
        <div className="flex-1">
          <h4 className="text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-tight mb-1">CashPilot Insight</h4>
          <p className="text-blue-900 dark:text-blue-200 text-sm italic">
            {loadingInsight ? 'Thinking...' : insight || 'Loading your business tip...'}
          </p>
        </div>
      </div>

      {/* Debt Cards */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('DEBTS')}
          className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm text-left active:scale-95 transition-transform"
        >
          <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg w-fit mb-3 text-orange-600">
            <Users size={20} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase mb-1">Owed to Me</p>
          <p className="text-xl font-bold text-orange-600">{formatCurrency(stats.totalDebtors)}</p>
        </button>

        <button 
          onClick={() => onNavigate('CREDITORS')}
          className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm text-left active:scale-95 transition-transform"
        >
          <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg w-fit mb-3 text-purple-600">
            <Wallet size={20} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase mb-1">I Owe</p>
          <p className="text-xl font-bold text-purple-600">{formatCurrency(stats.totalCreditors)}</p>
        </button>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-gray-400 text-xs font-bold uppercase mb-4">Inventory Quick View</h4>
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 space-y-4">
           {state.inventory.length === 0 ? (
             <p className="text-gray-400 text-sm text-center py-2">No inventory tracked yet.</p>
           ) : (
             state.inventory.slice(0, 3).map(item => (
               <div key={item.id} className="flex justify-between items-center">
                 <div>
                   <p className="font-semibold">{item.name}</p>
                   <p className="text-xs text-gray-500">Stock: {item.quantity}</p>
                 </div>
                 <div className="text-right">
                    <p className="font-bold text-emerald-600">{formatCurrency(item.sellingPrice)}</p>
                    <p className="text-[10px] text-gray-400">Profit: {formatCurrency(item.sellingPrice - item.costPrice)}</p>
                 </div>
               </div>
             ))
           )}
           <button 
            onClick={() => onNavigate('INVENTORY')}
            className="w-full text-center text-emerald-600 font-semibold text-sm pt-2 border-t border-gray-50 dark:border-gray-700"
          >
            Manage Inventory
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
