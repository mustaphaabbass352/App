
import React, { useState } from 'react';
import { TransactionType } from '../types';
import { CATEGORIES } from '../constants';
import { getTodayStr } from '../utils';

interface TransactionFormProps {
  onSubmit: (t: { type: TransactionType; amount: number; category: string; notes: string; date: string }) => void;
  onCancel: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onSubmit, onCancel }) => {
  const [type, setType] = useState<TransactionType>('INCOME');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES.INCOME[0]);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(getTodayStr());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;
    onSubmit({
      type,
      amount: Number(amount),
      category,
      notes,
      date
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Type Toggle */}
      <div className="flex p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
        <button
          type="button"
          onClick={() => { setType('INCOME'); setCategory(CATEGORIES.INCOME[0]); }}
          className={`flex-1 py-3 rounded-lg font-bold transition-all ${type === 'INCOME' ? 'bg-white dark:bg-gray-600 text-emerald-600 shadow-sm' : 'text-gray-500'}`}
        >
          Income
        </button>
        <button
          type="button"
          onClick={() => { setType('EXPENSE'); setCategory(CATEGORIES.EXPENSE[0]); }}
          className={`flex-1 py-3 rounded-lg font-bold transition-all ${type === 'EXPENSE' ? 'bg-white dark:bg-gray-600 text-red-600 shadow-sm' : 'text-gray-500'}`}
        >
          Expense
        </button>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Amount (GH₵)</label>
        <input
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          autoFocus
          className="w-full text-3xl font-bold p-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl focus:border-emerald-500 outline-none"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl outline-none"
          >
            {(type === 'INCOME' ? CATEGORIES.INCOME : CATEGORIES.EXPENSE).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl outline-none"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Notes (Optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What was this for?"
          className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl outline-none"
          rows={2}
        />
      </div>

      <div className="pt-4 flex space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 text-gray-500 font-bold"
        >
          Cancel
        </button>
        <button
          type="submit"
          className={`flex-1 py-4 rounded-2xl text-white font-bold shadow-lg transition-transform active:scale-95 ${type === 'INCOME' ? 'bg-emerald-600 shadow-emerald-200 dark:shadow-none' : 'bg-red-600 shadow-red-200 dark:shadow-none'}`}
        >
          Save {type === 'INCOME' ? 'Income' : 'Expense'}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
