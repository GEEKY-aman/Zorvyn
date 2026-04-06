import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SummaryCard } from '../components/ui/SummaryCard';
import { 
  TrendingUp, 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Target,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import { useMetrics } from '../hooks/useMetrics';
import { motion } from 'framer-motion';

export const DashboardOverview: React.FC = () => {
  const { transactions, currency, conversionRate, role } = useDashboard();
  const { 
    totalBalance, 
    totalIncome, 
    totalExpense, 
    spendingData, 
    monthlyComparisonData 
  } = useMetrics(transactions);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  const pieData = spendingData.slice(0, 5).map((item, index) => ({
    ...item,
    value: item.value * conversionRate,
    color: ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'][index % 5]
  }));

  const convertedMonthlyData = monthlyComparisonData.map(d => ({
    ...d,
    income: d.income * conversionRate,
    expense: d.expense * conversionRate
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
    >
      
      {/* Greeting Section */}
      <div className="flex-between">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.03em' }}>
            Systems Intelligence
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginTop: '0.25rem' }}>
            {role === 'admin' ? '[ADMIN ACCESS]' : '[VIEWER MODE]'} • Account activity mapped to global market rates.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Plus size={18} strokeWidth={2.5} />
            <span>NEW ENTRY</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="dashboard-grid">
        <div className="col-3">
          <SummaryCard 
            title="Net Capital" 
            amount={totalBalance} 
            type="balance" 
            icon={Wallet} 
            subtext="Consolidated asset value"
          />
        </div>
        <div className="col-3">
          <SummaryCard 
            title="Total Revenue" 
            amount={totalIncome} 
            type="income" 
            icon={ArrowUpCircle} 
            subtext="Verified deposits"
          />
        </div>
        <div className="col-3">
          <SummaryCard 
            title="Total Outflow" 
            amount={totalExpense} 
            type="expense" 
            icon={ArrowDownCircle} 
            subtext="Audit-ready expenditures"
          />
        </div>
        <div className="col-3">
          <SummaryCard 
            title="Efficiency Rate" 
            amount={savingsRate} 
            type="savings" 
            icon={Target} 
            subtext="Optimization trajectory"
          />
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="dashboard-grid">
        
        {/* Cash Flow Timeline */}
        <div className="col-8 glass-panel" style={{ height: '420px', display: 'flex', flexDirection: 'column' }}>
          <div className="flex-between" style={{ marginBottom: '2.5rem' }}>
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Revenue Velocity</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Comparison of income vs. expense performance</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
               <div className="flex-center" style={{ gap: '0.5rem' }}>
                 <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-600)' }} />
                 <span style={{ fontSize: '11px', fontWeight: 600 }}>INCOME</span>
               </div>
               <div className="flex-center" style={{ gap: '0.5rem' }}>
                 <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--border-strong)' }} />
                 <span style={{ fontSize: '11px', fontWeight: 600 }}>EXPENSE</span>
               </div>
            </div>
          </div>
          
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={convertedMonthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-main)' }}
                  contentStyle={{ 
                    background: 'var(--bg-sidebar)', 
                    border: '1px solid var(--border-strong)', 
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-lg)'
                  }}
                  formatter={(value: number) => formatCurrency(value, currency)}
                />
                <Bar dataKey="income" fill="var(--primary-600)" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="expense" fill="var(--border-strong)" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Allocation */}
        <div className="col-4 glass-panel" style={{ height: '420px', display: 'flex', flexDirection: 'column' }}>
           <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Sector Allocation</h3>
           <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '2rem' }}>Audit of expenditure by category</p>
           
           <div style={{ flex: 1 }}>
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieData}
                   innerRadius={75}
                   outerRadius={95}
                   paddingAngle={8}
                   dataKey="value"
                 >
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip formatter={(value: number) => formatCurrency(value, currency)} />
               </PieChart>
             </ResponsiveContainer>
           </div>
           
           <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {pieData.map(item => (
                <div key={item.name} className="flex-between">
                  <div className="flex-center" style={{ gap: '0.75rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: item.color }} />
                    <span style={{ fontSize: '12px', fontWeight: 500 }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700 }}>
                    {formatCurrency(item.value, currency)}
                  </span>
                </div>
              ))}
           </div>
        </div>

      </div>

    </motion.div>
  );
};
