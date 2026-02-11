
export type TransactionType = 'INCOME' | 'EXPENSE';
export type DebtType = 'DEBTOR' | 'CREDITOR';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  notes: string;
  date: string;
}

export interface Debt {
  id: string;
  type: DebtType;
  name: string;
  amount: number;
  phoneNumber?: string;
  dueDate: string;
  isPaid: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  costPrice: number;
  sellingPrice: number;
  quantity: number;
}

export interface AppState {
  transactions: Transaction[];
  debts: Debt[];
  inventory: InventoryItem[];
  theme: 'light' | 'dark';
  businessName: string;
}

export type View = 'DASHBOARD' | 'TRANSACTIONS' | 'DEBTS' | 'CREDITORS' | 'INVENTORY' | 'REPORTS' | 'SETTINGS';
