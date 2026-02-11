
import React, { useMemo } from 'react';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils';
import { Trash2, ShoppingBag, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const grouped = useMemo(() => {
    const groups: Record<string, Transaction[]> = {};
    transactions.forEach(t => {
      if (!groups[t.date]) groups[t.date] = [];
      groups[t.date].push(t);
    });
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-6">
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-6">
          <ArrowLeftRight size={48} className="text-gray-300" />
        </div>
        <h3 className="text-xl font-bold mb-2">No transactions yet</h3>
        <p className="text-gray-500 max-w-xs">Tap the green + button to record your first income or expense.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold mb-6">Cash History</h1>
      {grouped.map(([date, items]) => (
        <div key={date}>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{formatDate(date)}</h3>
          <div className="space-y-3">
            {items.map(t => (
              <div 
                key={t.id} 
                className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center justify-between group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${t.type === 'INCOME' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20'}`}>
                    {t.type === 'INCOME' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                  </div>
                  <div>
                    <p className="font-bold">{t.category}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[150px]">{t.notes || 'No notes'}</p>
                  </div>
                </div>
                <div className="text-right flex items-center">
                  <p className={`font-bold mr-4 ${t.type === 'INCOME' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {t.type === 'INCOME' ? '+' : '-'}{formatCurrency(t.amount)}
                  </p>
                  <button 
                    onClick={() => onDelete(t.id)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

import { ArrowLeftRight } from 'lucide-react';
export default TransactionList;
