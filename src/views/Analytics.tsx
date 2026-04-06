import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  Cell
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import { useMetrics } from '../hooks/useMetrics';
import { TrendingUp, ArrowUpRight, Zap } from 'lucide-react';

export const Analytics: React.FC = () => {
  const { transactions, currency, conversionRate } = useDashboard();
  const { spendingData, trendData, insights } = useMetrics(transactions);

  const convertedTrendData = trendData.map(d => ({
    ...d,
    balance: d.balance * conversionRate,
    income: d.income * conversionRate,
    expense: d.expense * conversionRate
  }));

  const convertedSpendingData = spendingData.slice(0, 6).map((item, index) => ({
    ...item,
    value: item.value * conversionRate,
    fill: ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'][index % 6]
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Advanced Analytics</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Deep dive into your financial performance over time.</p>
      </header>

      {/* Main Trends */}
      <div className="glass-panel" style={{ height: '450px' }}>
        <div className="flex-between" style={{ marginBottom: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Balance Trajectory</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Net net worth trend (Last 14 samples)</p>
          </div>
          <div style={{ height: '32px', padding: '0 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: 700 }}>
             <TrendingUp size={14} style={{ marginRight: '0.5rem', color: 'var(--success-600)' }} />
             Live Sync
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={convertedTrendData}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary-600)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--primary-600)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis hide />
            <Tooltip 
               contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--border-strong)', borderRadius: '12px' }}
               formatter={(value: any) => formatCurrency(Number(value), currency)}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="var(--primary-600)" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="dashboard-grid">
        {/* Expenditure Velocity */}
        <div className="col-8 glass-panel" style={{ height: '400px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2rem' }}>Spend Velocity</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={convertedSpendingData} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600 }} />
              <Tooltip formatter={(value: any) => formatCurrency(Number(value), currency)} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                {convertedSpendingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Insight Breakdown */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ flex: 1, background: 'var(--primary-600)', color: 'white', border: 'none' }}>
             <Zap size={24} style={{ marginBottom: '1rem' }} />
             <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Efficiency Score</h3>
             <p style={{ opacity: 0.8, fontSize: '12px', marginTop: '0.5rem' }}>You've managed a {insights.savingsRate}% efficiency rate this session.</p>
             <div style={{ marginTop: '2rem', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${insights.savingsRate}%`, height: '100%', background: 'white' }} />
             </div>
          </div>
          
          <div className="glass-panel" style={{ flex: 1 }}>
             <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Predictions</h3>
             <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Based on historical run-rate, your liquidity is highly stable.</p>
             <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ padding: '0.5rem', background: 'var(--success-50)', color: 'var(--success-600)', borderRadius: '6px' }}>
                   <ArrowUpRight size={18} />
                </div>
                <div>
                   <p style={{ fontSize: '13px', fontWeight: 700 }}>Low Volatility Detected</p>
                   <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>System health: Optimistic</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
