
import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { formatCurrency } from '../utils';
import { Plus, Minus, Package, Calculator, X } from 'lucide-react';

interface InventoryTrackerProps {
  inventory: InventoryItem[];
  onAdd: (item: Omit<InventoryItem, 'id'>) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

const InventoryTracker: React.FC<InventoryTrackerProps> = ({ inventory, onAdd, onUpdateQty }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [sell, setSell] = useState('');
  const [qty, setQty] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      name,
      costPrice: Number(cost),
      sellingPrice: Number(sell),
      quantity: Number(qty) || 0
    });
    setName(''); setCost(''); setSell(''); setQty(''); setShowAdd(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"
        >
          <Package size={18} />
          Add Product
        </button>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
            <button type="button" onClick={() => setShowAdd(false)} className="absolute top-4 right-4 text-gray-400"><X size={24} /></button>
            <h2 className="text-xl font-bold mb-6">New Product</h2>
            <div className="space-y-4">
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Product Name" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={cost} onChange={e => setCost(e.target.value)} placeholder="Buy (Cost)" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
                <input type="number" value={sell} onChange={e => setSell(e.target.value)} placeholder="Sell (Price)" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
              </div>
              <input type="number" value={qty} onChange={e => setQty(e.target.value)} placeholder="Stock Quantity" className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl" required />
              
              {cost && sell && (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm mb-1 uppercase">
                    <Calculator size={14} /> Profit Preview
                  </div>
                  <div className="flex justify-between">
                    <p className="text-sm">Profit per item:</p>
                    <p className="font-bold text-emerald-600">{formatCurrency(Number(sell) - Number(cost))}</p>
                  </div>
                </div>
              )}
              
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg mt-2">Add to Stock</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {inventory.length === 0 ? (
          <p className="text-center py-20 text-gray-400">Track your products and margins here.</p>
        ) : (
          inventory.map(item => (
            <div key={item.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <div className="flex gap-4 mt-1">
                    <p className="text-xs text-gray-500 uppercase">Buy: <span className="font-bold text-gray-700 dark:text-gray-300">{formatCurrency(item.costPrice)}</span></p>
                    <p className="text-xs text-gray-500 uppercase">Sell: <span className="font-bold text-emerald-600">{formatCurrency(item.sellingPrice)}</span></p>
                  </div>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 text-xs font-bold px-2 py-1 rounded">
                   Margin: {(((item.sellingPrice - item.costPrice) / item.sellingPrice) * 100).toFixed(0)}%
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-gray-500">In Stock:</p>
                  <p className={`text-lg font-bold ${item.quantity < 5 ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
                    {item.quantity}
                  </p>
                </div>
                <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
                  <button onClick={() => onUpdateQty(item.id, -1)} className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 active:scale-90"><Minus size={18} /></button>
                  <span className="w-8 text-center font-bold text-gray-400">|</span>
                  <button onClick={() => onUpdateQty(item.id, 1)} className="w-10 h-10 flex items-center justify-center text-emerald-600 active:scale-90"><Plus size={18} /></button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InventoryTracker;
