import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Calendar, Tag, FileText } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { toast } from 'sonner';
import type { TransactionType } from '../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose }) => {
  const { addTransaction } = useDashboard();
  
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [desc, setDesc] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    
    if (!amount || !category || !date) {
      toast.error('Please fill out all required fields.');
      return;
    }
    
    if (parsedAmount <= 0) {
      toast.error('Amount must be greater than zero.');
      return;
    }

    addTransaction({
      amount: parsedAmount,
      category,
      type,
      date,
      description: desc || `${category} ${type}`
    });

    setAmount('');
    setCategory('');
    setDesc('');
    onClose();
    toast.success('Transaction added successfully!');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="glass-panel"
            style={{ width: '100%', maxWidth: '450px', position: 'relative', padding: '2rem' }}
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
              <h2 className="text-xl font-bold tracking-tight">ADD TRANSACTION</h2>
              <button className="btn-icon" onClick={onClose} style={{ borderRadius: '50%' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label className="text-secondary font-bold mb-2" style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase' }}>Amount</label>
                  <input type="number" step="0.01" className="input-base text-xl font-bold tabular-data" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} autoFocus required />
                </div>
                <div style={{ width: '130px' }}>
                  <label className="text-secondary font-bold mb-2" style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase' }}>Type</label>
                  <select className="input-base" style={{ fontWeight: 600 }} value={type} onChange={e => setType(e.target.value as TransactionType)}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-secondary font-bold mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  <Calendar size={12} /> Date
                </label>
                <input type="date" className="input-base" value={date} onChange={e => setDate(e.target.value)} required />
              </div>
              
              <div>
                <label className="text-secondary font-bold mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  <Tag size={12} /> Category
                </label>
                <input type="text" className="input-base" placeholder="e.g. Shopping, Rent, Salary" value={category} onChange={e => setCategory(e.target.value)} required />
              </div>

              <div>
                <label className="text-secondary font-bold mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  <FileText size={12} /> Note (Optional)
                </label>
                <input type="text" className="input-base" placeholder="Brief description..." value={desc} onChange={e => setDesc(e.target.value)} />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, gap: '0.75rem', height: '3rem', fontSize: '0.9rem' }}>
                  <Plus size={18} /> CREATE TRANSACTION
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

