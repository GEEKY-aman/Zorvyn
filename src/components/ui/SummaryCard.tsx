import React from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/formatters';
import { useDashboard } from '../../context/DashboardContext';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  amount: number;
  type: 'balance' | 'income' | 'expense' | 'savings';
  icon: React.ElementType;
  subtext?: string;
}

// Mock data for sparklines
const sparklineData = [
  { value: 400 }, { value: 300 }, { value: 600 }, { value: 500 }, 
  { value: 700 }, { value: 600 }, { value: 900 }, { value: 800 }
];

export const SummaryCard = ({ title, amount, type, icon: Icon, subtext }: SummaryCardProps) => {
  const { currency, conversionRate } = useDashboard();
  const convertedValue = amount * conversionRate;
  
  const getCardStyle = () => {
    switch (type) {
      case 'income':  return { color: 'var(--success-600)', bg: 'var(--success-50)' };
      case 'expense': return { color: 'var(--danger-600)', bg: 'var(--danger-50)' };
      case 'balance':  return { color: 'var(--primary-600)', bg: 'var(--primary-50)' };
      case 'savings': return { color: '#8b5cf6', bg: '#f5f3ff' }; // Custom Purple
      default: return { color: 'var(--text-muted)', bg: 'var(--bg-main)' };
    }
  };

  const style = getCardStyle();

  return (
    <motion.div 
      className="glass-panel"
      whileHover={{ y: -4, boxShadow: 'var(--shadow-xl)' }}
      style={{ 
        flex: 1, 
        minWidth: '280px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="flex-between">
        <div style={{ 
          background: style.bg, 
          color: style.color,
          padding: '0.625rem',
          borderRadius: '12px'
        }}>
          <Icon size={20} strokeWidth={2.5} />
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.25rem',
          padding: '0.25rem 0.5rem',
          borderRadius: '6px',
          background: type === 'income' ? 'var(--success-50)' : 'var(--danger-50)',
          color: type === 'income' ? 'var(--success-600)' : 'var(--danger-600)',
          fontSize: '11px',
          fontWeight: 700
        }}>
          {type === 'income' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          12.5%
        </div>
      </div>

      <div>
        <p className="text-muted" style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</p>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '0.25rem' }}>
          {formatCurrency(convertedValue, currency)}
        </h2>
        {subtext && <p className="text-muted" style={{ fontSize: '11px', marginTop: '0.5rem' }}>{subtext}</p>}
      </div>

      {/* Sparkline Overlay */}
      <div style={{ height: '40px', width: '100%', marginTop: '0.5rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparklineData}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={style.color} 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};


