import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Sun, Moon, Search, Bell, Globe, ChevronDown, Check } from 'lucide-react';
import type { Currency } from '../types';

export const Header: React.FC = () => {
  const { theme, setTheme, currency, setCurrency } = useDashboard();
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const currencies: Currency[] = ['INR', 'USD', 'EUR'];

  return (
    <header className="header-container" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Global Search / Command Bar */}
      <div className="kbd-search" onClick={() => {}}>
        <Search size={16} />
        <span>Search anything...</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
          <span className="kbd-shortcut">⌘</span>
          <span className="kbd-shortcut">K</span>
        </div>
      </div>
      
      <div className="flex-center" style={{ gap: '1.5rem' }}>
        
        {/* Currency Switcher */}
        <div style={{ position: 'relative' }}>
          <button 
            className="btn-icon" 
            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
            style={{ 
              background: 'var(--bg-sidebar)', 
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '0.4rem 0.75rem',
              gap: '0.5rem',
              color: 'var(--text-main)',
              fontSize: '13px',
              fontWeight: 700
            }}
          >
            <Globe size={14} className="text-muted" />
            {currency}
            <ChevronDown size={14} style={{ opacity: 0.5 }} />
          </button>
          
          {isCurrencyOpen && (
            <div className="glass-panel" style={{ 
              position: 'absolute', 
              top: '120%', 
              right: 0, 
              width: '120px', 
              padding: '0.5rem',
              zIndex: 100,
              boxShadow: 'var(--shadow-lg)'
            }}>
              {currencies.map(c => (
                <div 
                  key={c}
                  onClick={() => { setCurrency(c); setIsCurrencyOpen(false); }}
                  style={{ 
                    padding: '0.5rem 0.75rem', 
                    borderRadius: 'var(--radius-md)', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    fontWeight: 600,
                    background: currency === c ? 'var(--primary-50)' : 'transparent',
                    color: currency === c ? 'var(--primary-600)' : 'var(--text-main)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-main)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = currency === c ? 'var(--primary-50)' : 'transparent'}
                >
                  {c}
                  {currency === c && <Check size={14} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action icons */}
        <div className="flex-center" style={{ gap: '0.5rem' }}>
          <button 
            className="btn-icon" 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            title="Toggle theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          
          <div style={{ position: 'relative' }}>
            <button className="btn-icon">
              <Bell size={18} />
              <div style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: 'var(--danger-600)', borderRadius: '50%', border: '2px solid var(--bg-main)' }} />
            </button>
          </div>
        </div>

        <div style={{ height: '24px', width: '1px', background: 'var(--border-subtle)' }} />

        {/* User profile mini */}
        <div className="flex-center" style={{ gap: '0.75rem', cursor: 'pointer' }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            background: 'var(--primary-600)', 
            color: 'white', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontWeight: 600,
            fontSize: '12px'
          }}>
            S
          </div>
        </div>
      </div>
    </header>
  );
};
