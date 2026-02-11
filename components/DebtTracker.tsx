
import React, { useState } from 'react';
import { Debt, DebtType } from '../types';
import { formatCurrency, formatDate, getTodayStr } from '../utils';
import { MessageCircle, CheckCircle2, UserPlus, Phone, Calendar, X } from 'lucide-react';

interface DebtTrackerProps {
  type: DebtType;
  debts: Debt[];
  onUpdate: (id: string, isPaid: boolean) => void;
  onAdd: (d: Omit<Debt, 'id' | 'isPaid'>) => void;
}

const DebtTracker: React.FC<DebtTrackerProps> = ({ type, debts, onUpdate, onAdd }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [dueDate, setDueDate] = useState(getTodayStr());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount) return;
    onAdd({
      type,
      name,
      amount: Number(amount),
      phoneNumber: phone,
      dueDate
    });
    setName(''); setAmount(''); setPhone(''); setShowAdd(false);
  };

  const handleWhatsApp = (debt: Debt) => {
    const message = `Hello ${debt.name}, this is a friendly reminder about the payment of ${formatCurrency(debt.amount)} due on ${formatDate(debt.dueDate)}. Thank you!`;
    const cleanPhone = debt.phoneNumber?.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const activeDebts = debts.filter(d => !d.isPaid);
  const paidDebts = debts.filter(d => d.isPaid);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{type === 'DEBTOR' ? 'Debtors' : 'Creditors'}</h1>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"
        >
          <UserPlus size={18} />
          Add {type === 'DEBTOR' ? 'Debtor' : 'Supplier'}
        </button>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
            <button type="button" onClick={() => setShowAdd(false)} className="absolute top-4 right-4 text-gray-400"><X size={24} /></button>
            <h2 className="text-xl font-bold mb-6">New {type === 'DEBTOR' ? 'Debt' : 'Supplier Owed'}</h2>
            <div className="space-y-4">
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount (GH₵)" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="WhatsApp Phone" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" />
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" />
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg mt-2">Save Record</button>
            </div>
          </form>
        </div>
      )}

      {activeDebts.length === 0 && paidDebts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400">No records found here.</p>
        </div>
      ) : (
        <>
          {activeDebts.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Outstanding</h3>
              {activeDebts.map(debt => (
                <div key={debt.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-lg">{debt.name}</p>
                      <p className="text-emerald-600 font-bold text-xl">{formatCurrency(debt.amount)}</p>
                    </div>
                    <div className="flex gap-2">
                       {debt.phoneNumber && type === 'DEBTOR' && (
                        <button 
                          onClick={() => handleWhatsApp(debt)}
                          className="bg-green-500 text-white p-3 rounded-xl shadow-md active:scale-95 transition-transform"
                        >
                          <MessageCircle size={20} />
                        </button>
                       )}
                       <button 
                        onClick={() => onUpdate(debt.id, true)}
                        className="bg-emerald-600 text-white p-3 rounded-xl shadow-md active:scale-95 transition-transform"
                       >
                         <CheckCircle2 size={20} />
                       </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-50 dark:border-gray-700 pt-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      Due: {formatDate(debt.dueDate)}
                    </div>
                    {debt.phoneNumber && (
                      <div className="flex items-center gap-1">
                        <Phone size={14} />
                        {debt.phoneNumber}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {paidDebts.length > 0 && (
            <div className="space-y-4 pt-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Paid / Settled</h3>
              {paidDebts.map(debt => (
                <div key={debt.id} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 flex justify-between items-center opacity-60">
                   <div>
                      <p className="font-semibold">{debt.name}</p>
                      <p className="text-xs text-gray-400">Paid on {formatDate(getTodayStr())}</p>
                    </div>
                    <p className="font-bold line-through">{formatCurrency(debt.amount)}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DebtTracker;
