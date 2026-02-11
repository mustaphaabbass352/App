
import React, { useMemo } from 'react';
import { AppState } from '../types';
import { formatCurrency } from '../utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Download, FileText, Share2 } from 'lucide-react';

interface ReportsProps {
  state: AppState;
}

const Reports: React.FC<ReportsProps> = ({ state }) => {
  const chartData = useMemo(() => {
    // Last 7 days summary
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const dayTransactions = state.transactions.filter(t => t.date === date);
      return {
        date: date.split('-')[2], // Day only for chart labels
        income: dayTransactions.filter(t => t.type === 'INCOME').reduce((a, b) => a + b.amount, 0),
        expense: dayTransactions.filter(t => t.type === 'EXPENSE').reduce((a, b) => a + b.amount, 0)
      };
    });
  }, [state.transactions]);

  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {};
    state.transactions.filter(t => t.type === 'EXPENSE').forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [state.transactions]);

  const totalMonthly = useMemo(() => {
    const now = new Date();
    const thisMonth = now.toISOString().slice(0, 7);
    const monthTrans = state.transactions.filter(t => t.date.startsWith(thisMonth));
    
    const income = monthTrans.filter(t => t.type === 'INCOME').reduce((a, b) => a + b.amount, 0);
    const expense = monthTrans.filter(t => t.type === 'EXPENSE').reduce((a, b) => a + b.amount, 0);
    
    return { income, expense, profit: income - expense };
  }, [state.transactions]);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Business Report',
        text: `Check out my monthly report for ${state.businessName}: Profit ${formatCurrency(totalMonthly.profit)}`,
        url: window.location.href
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Reports</h1>
        <div className="flex gap-2">
          <button onClick={handleShare} className="p-2 text-gray-500 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm"><Share2 size={20} /></button>
          <button onClick={handlePrint} className="p-2 text-emerald-600 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm"><Download size={20} /></button>
        </div>
      </div>

      {/* Monthly Highlight */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm print:shadow-none">
        <h3 className="text-gray-400 text-xs font-bold uppercase mb-4">This Month</h3>
        <div className="grid grid-cols-1 gap-4">
           <div className="flex justify-between items-center">
             <span className="text-sm font-medium">Total Income</span>
             <span className="text-xl font-bold text-emerald-600">+{formatCurrency(totalMonthly.income)}</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-sm font-medium">Total Expense</span>
             <span className="text-xl font-bold text-red-600">-{formatCurrency(totalMonthly.expense)}</span>
           </div>
           <div className="pt-4 border-t border-gray-50 dark:border-gray-700 flex justify-between items-center">
             <span className="text-lg font-bold">Net Profit</span>
             <span className="text-2xl font-black text-emerald-600">{formatCurrency(totalMonthly.profit)}</span>
           </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm print:hidden">
        <h3 className="text-gray-400 text-xs font-bold uppercase mb-6">Cashflow (Last 7 Days)</h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                cursor={{ fill: 'transparent' }}
              />
              <Bar dataKey="income" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense Categories */}
      {categoryData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-gray-400 text-xs font-bold uppercase mb-6">Expense Breakdown</h3>
          <div className="space-y-4">
            {categoryData.sort((a,b) => b.value - a.value).map((cat, i) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{cat.name}</span>
                  <span className="font-bold">{formatCurrency(cat.value)}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-500 transition-all duration-1000"
                    style={{ width: `${(cat.value / totalMonthly.expense) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Export Options */}
      <div className="pt-4 grid grid-cols-1 gap-3 print:hidden">
        <button className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg text-emerald-600">
                <FileText size={20} />
             </div>
             <div className="text-left">
               <p className="font-bold">Monthly PDF Statement</p>
               <p className="text-xs text-gray-400 italic">Premium Feature</p>
             </div>
          </div>
          <span className="text-xs font-bold text-emerald-600 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/40 rounded-full">UPGRADE</span>
        </button>
      </div>
    </div>
  );
};

export default Reports;
