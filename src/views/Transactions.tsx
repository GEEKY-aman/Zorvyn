import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Filter, 
  Download, 
  MoreVertical,
  CheckCircle2,
  Clock,
  ExternalLink
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { motion, AnimatePresence } from 'framer-motion';

export const Transactions: React.FC = () => {
  const { transactions, currency, conversionRate, deleteTransaction, role } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="glass-panel" style={{ padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      
      {/* Table Header / Toolbar */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-sidebar)' }}>
        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, letterSpacing: '-0.01em' }}>Ledger Records</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Historical financial audit trail</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-icon" style={{ border: '1px solid var(--border-strong)', borderRadius: '8px' }}>
              <Download size={16} />
            </button>
            <button className="btn-icon" style={{ border: '1px solid var(--border-strong)', borderRadius: '8px' }}>
              <Filter size={16} />
            </button>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search records by description or category..." 
            className="input-primary"
            style={{ width: '100%', paddingLeft: '3rem', fontSize: '13px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem' }}>
          {['all', 'income', 'expense'].map((t) => (
            <button 
              key={t}
              onClick={() => setFilterType(t as any)}
              style={{ 
                fontSize: '11px', 
                fontWeight: 700, 
                textTransform: 'uppercase', 
                padding: '0.375rem 0.75rem', 
                borderRadius: '6px',
                background: filterType === t ? 'var(--primary-600)' : 'transparent',
                color: filterType === t ? 'white' : 'var(--text-muted)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table Body */}
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: '48px', paddingLeft: '1.5rem' }}>
                <input type="checkbox" />
              </th>
              <th>Transaction</th>
              <th>Category</th>
              <th>Status</th>
              <th style={{ textAlign: 'right', paddingRight: '1.5rem' }}>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredTransactions.map((tx) => (
                <motion.tr 
                  key={tx.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  layout
                >
                  <td style={{ paddingLeft: '1.5rem' }}>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '10px', 
                        background: tx.type === 'income' ? 'var(--success-50)' : 'var(--danger-50)', 
                        color: tx.type === 'income' ? 'var(--success-600)' : 'var(--danger-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {tx.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: '13px' }}>{tx.description}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-muted)', fontSize: '11px', marginTop: '2px' }}>
                          <Clock size={10} />
                          {tx.date}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>{tx.category}</span>
                  </td>
                  <td>
                    <span className={`badge ${tx.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                      {tx.type === 'income' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                      {tx.type === 'income' ? 'COMPLETED' : 'PROCESSED'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', paddingRight: '1.5rem' }}>
                    <p style={{ 
                      fontWeight: 700, 
                      fontSize: '14px', 
                      color: tx.type === 'income' ? 'var(--success-600)' : 'var(--text-main)' 
                    }}>
                      {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount * conversionRate, currency)}
                    </p>
                  </td>
                  <td style={{ width: '48px', paddingRight: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-icon">
                        <ExternalLink size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <div style={{ marginBottom: '1.5rem', color: 'var(--border-strong)' }}>
              <Search size={48} style={{ margin: '0 auto' }} />
            </div>
            <h4 style={{ fontSize: '14px', fontWeight: 700 }}>No records found</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Adjust your filters or search terms to locate specific audit entries.</p>
          </div>
        )}
      </div>

      {/* Pagination / Footer */}
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Showing <b>{filteredTransactions.length}</b> of <b>{transactions.length}</b> audit entries
        </p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
           <button className="btn-outline" style={{ padding: '0.4rem 0.75rem', fontSize: '11px', fontWeight: 700 }}>PREV</button>
           <button className="btn-outline" style={{ padding: '0.4rem 0.75rem', fontSize: '11px', fontWeight: 700 }}>NEXT</button>
        </div>
      </div>
    </div>
  );
};
