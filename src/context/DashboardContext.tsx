import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Transaction, Role, Theme, Currency } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { subDays, format } from 'date-fns';
import { toast } from 'sonner';

interface DashboardContextType {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  role: Role;
  setRole: (role: Role) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
  conversionRate: number;
}

const EXCHANGE_RATES: Record<Currency, number> = {
  'INR': 1,
  'USD': 0.012,
  'EUR': 0.011
};

const generateMockData = (): Transaction[] => {
  const categories = {
    expense: ['Food & Dining', 'Transportation', 'Housing', 'Entertainment', 'Shopping', 'Utilities', 'Healthcare', 'Software'],
    income: ['Salary', 'Freelance', 'Investments', 'Dividend', 'Cashback']
  };

  const descriptions: Record<string, string[]> = {
    'Food & Dining': ['Starbucks Coffee', 'Zomato Order', 'Dinner at Mainland China', 'Grocery Shopping', 'Subway'],
    'Transportation': ['Uber Ride', 'Petrol Refill', 'Auto Fare', 'Parking Fee'],
    'Housing': ['Monthly Rent', 'Society Maintenance', 'Furniture Assembly'],
    'Entertainment': ['Netflix Subscription', 'Movie Tickets', 'Spotify Premium', 'Gaming'],
    'Shopping': ['Amazon Purchase', 'Clothing at Zara', 'Nike Shoes'],
    'Utilities': ['Electricity Bill', 'Water Bill', 'Internet Subscription'],
    'Salary': ['Monthly Salary Deposit', 'Quarterly Bonus'],
    'Freelance': ['Upwork Project Payment', 'Direct Client Transfer'],
    'Investments': ['Stock Dividend', 'Mutual Fund Redemption']
  };

  const data: Transaction[] = [];
  const today = new Date();

  for (let i = 0; i < 45; i++) {
    const isIncome = Math.random() > 0.8;
    const type = isIncome ? 'income' : 'expense';
    const categoryArray = categories[type];
    const category = categoryArray[Math.floor(Math.random() * categoryArray.length)];
    
    const descArray = descriptions[category] || [`Payment for ${category}`];
    const description = descArray[Math.floor(Math.random() * descArray.length)];
    
    const amount = isIncome 
      ? Math.floor(Math.random() * 80000) + 15000
      : Math.floor(Math.random() * 5000) + 100;

    data.push({
      id: uuidv4(),
      date: format(subDays(today, Math.floor(Math.random() * 90)), 'yyyy-MM-dd'),
      amount,
      category,
      type,
      description
    });
  }

  return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('zorvyn_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return generateMockData();
      }
    }
    return generateMockData();
  });

  const [role, setRole] = useState<Role>(() => {
    const saved = localStorage.getItem('zorvyn_role');
    return (saved as Role) || 'admin';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('zorvyn_theme');
    if (saved) return saved as Theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('zorvyn_currency');
    return (saved as Currency) || 'INR';
  });

  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const conversionRate = useMemo(() => EXCHANGE_RATES[currency], [currency]);

  useEffect(() => {
    localStorage.setItem('zorvyn_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('zorvyn_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('zorvyn_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('zorvyn_currency', currency);
  }, [currency]);

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx = { ...tx, id: uuidv4() };
    setTransactions(prev => [newTx, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    toast.success(`Transaction logged: ${newTx.description}`);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast.info("Record removed permanently.");
  };

  const safeSetRole = (newRole: Role) => {
    setRole(newRole);
    toast(`Workspace role updated to ${newRole.toUpperCase()}`);
  };

  const safeSetCurrency = (newCurrency: Currency) => {
    setCurrency(newCurrency);
    toast(`Currency switched to ${newCurrency}`);
  };

  return (
    <DashboardContext.Provider value={{ 
      transactions, addTransaction, deleteTransaction, 
      role, setRole: safeSetRole, 
      theme, setTheme,
      currency, setCurrency: safeSetCurrency,
      isSidebarOpen, setSidebarOpen,
      conversionRate
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
