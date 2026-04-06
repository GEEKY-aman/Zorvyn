import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { TrendingUp, TrendingDown, Circle } from 'lucide-react';
import { useMetrics } from '../hooks/useMetrics';

export const Insights: React.FC = () => {
  const { transactions } = useDashboard();
  const { insights } = useMetrics(transactions);

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <h3 className="font-bold text-sm tracking-widest text-secondary" style={{ textTransform: 'uppercase' }}>
        Quick Insights
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Top Category */}
        <div>
          <p className="text-secondary font-bold mb-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Top Category</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Circle size={16} fill="var(--text-primary)" stroke="none" />
            <h4 className="text-2xl font-bold">{insights.topCategory}</h4>
          </div>
          <p className="text-secondary mt-1" style={{ fontSize: '0.8rem' }}>{insights.topCategoryPercent}% of total spend</p>
        </div>

        {/* Monthly Comparison */}
        <div>
          <p className="text-secondary font-bold mb-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Monthly Comparison</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h4 className="text-xl font-bold">{Math.abs(insights.expenseComparison)}%{insights.expenseComparison >= 0 ? ' higher' : ' lower'}</h4>
          </div>
          <p className="text-secondary mt-1" style={{ fontSize: '0.8rem' }}>vs March 2026</p>
        </div>

        {/* Savings Rate */}
        <div>
          <p className="text-secondary font-bold mb-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Savings Rate</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <h4 className="text-2xl font-bold">{insights.savingsRate}%</h4>
          </div>
          <p className="text-secondary mt-1" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {insights.savingsRate > 20 ? <TrendingUp size={12} className="text-success" /> : <TrendingDown size={12} className="text-danger" />}
            {insights.savingsRate > 20 ? 'Improving trend' : 'Needs attention'}
          </p>
        </div>

      </div>
    </div>
  );
};

