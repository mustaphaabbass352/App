
import { CURRENCY } from './constants';

export const formatCurrency = (amount: number) => {
  return `${CURRENCY} ${amount.toLocaleString('en-GH', { minimumFractionDigits: 2 })}`;
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-GH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const getTodayStr = () => {
  return new Date().toISOString().split('T')[0];
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};
