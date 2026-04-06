import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  CreditCard, 
  Plus, 
  Settings, 
  Lock, 
  Eye, 
  EyeOff, 
  Copy,
  LayoutGrid,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { motion } from 'framer-motion';

export const Cards: React.FC = () => {
  const { currency, conversionRate } = useDashboard();
  const [showFullNumber, setShowFullNumber] = useState(false);
  const [selectedCard, setSelectedCard] = useState(0);

  const cards = [
    { 
      id: 1, 
      type: 'Visa Infinite', 
      number: '4532 1982 7743 9102', 
      expiry: '12/28', 
      cvv: '***',
      balance: 145000, 
      limit: 500000,
      color: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
      brand: 'VISA'
    },
    { 
      id: 2, 
      type: 'Mastercard Black', 
      number: '5412 8832 1092 3341', 
      expiry: '09/27', 
      cvv: '***',
      balance: 85200, 
      limit: 300000,
      color: 'linear-gradient(135deg, #4338ca 0%, #6366f1 100%)',
      brand: 'Mastercard'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header className="flex-between">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Vault Assets</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>View and manage your active financial hardware.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Plus size={18} strokeWidth={2.5} />
          <span>REQUEST CARD</span>
        </button>
      </header>

      <div className="dashboard-grid">
        {/* Virtual Card Interactive */}
        <div className="col-8">
          <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
             {cards.map((card, idx) => (
               <motion.div 
                 key={card.id}
                 onClick={() => setSelectedCard(idx)}
                 initial={{ scale: 0.95, opacity: 0 }}
                 animate={{ 
                    scale: selectedCard === idx ? 1 : 0.95, 
                    opacity: 1,
                    boxShadow: selectedCard === idx ? '0 20px 40px -10px rgba(0,0,0,0.2)' : 'none'
                 }}
                 layout
                 style={{ 
                    minWidth: '400px', 
                    height: '240px', 
                    background: card.color, 
                    borderRadius: 'var(--radius-xl)',
                    padding: '2rem',
                    color: 'white',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: selectedCard === idx ? '2px solid var(--primary-600)' : 'none'
                 }}
               >
                 {/* Card Branding */}
                 <div className="flex-between">
                   <div style={{ display: 'flex', flexDirection: 'column' }}>
                     <p style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', opacity: 0.8 }}>{card.type}</p>
                     <p style={{ fontSize: '10px', opacity: 0.6 }}>BUSINESS REWARDS</p>
                   </div>
                   <div style={{ fontWeight: 800, fontSize: '18px', fontStyle: 'italic' }}>{card.brand}</div>
                 </div>

                 {/* Card Details */}
                 <div style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '0.15em', display: 'flex', gap: '1rem' }}>
                   {showFullNumber && selectedCard === idx ? card.number : '4532 **** **** 9102'}
                 </div>

                 <div className="flex-between">
                   <div>
                     <p style={{ fontSize: '9px', fontWeight: 700, opacity: 0.6, textTransform: 'uppercase' }}>Valid Thru</p>
                     <p style={{ fontSize: '14px', fontWeight: 700 }}>{card.expiry}</p>
                   </div>
                   <div>
                     <p style={{ fontSize: '9px', fontWeight: 700, opacity: 0.6, textTransform: 'uppercase' }}>CVV</p>
                     <p style={{ fontSize: '14px', fontWeight: 700 }}>***</p>
                   </div>
                   <div style={{ width: '48px', height: '36px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', backdropFilter: 'blur(4px)' }}></div>
                 </div>
                 
                 {/* Decorative Circle */}
                 <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
               </motion.div>
             ))}
          </div>

          <div className="glass-panel" style={{ marginTop: '2rem' }}>
             <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
               <h3 style={{ fontSize: '15px', fontWeight: 800 }}>Spending Intelligence</h3>
               <div className="flex-center" style={{ gap: '0.5rem' }}>
                 <button className="btn-icon" onClick={() => setShowFullNumber(!showFullNumber)}>
                   {showFullNumber ? <EyeOff size={16} /> : <Eye size={16} />}
                 </button>
                 <button className="btn-icon"><Copy size={16} /></button>
                 <button className="btn-icon"><Settings size={16} /></button>
               </div>
             </div>

             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                   <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Available Credit</p>
                   <p style={{ fontSize: '24px', fontWeight: 800 }}>{formatCurrency((cards[selectedCard].limit - cards[selectedCard].balance) * conversionRate, currency)}</p>
                </div>
                <div>
                   <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Current Utilization</p>
                   <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary-600)' }}>{Math.round((cards[selectedCard].balance / cards[selectedCard].limit) * 100)}%</p>
                </div>
             </div>

             <div style={{ marginTop: '2rem', height: '12px', background: 'var(--bg-main)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: `${(cards[selectedCard].balance / cards[selectedCard].limit) * 100}%`, height: '100%', background: 'var(--primary-600)' }} />
             </div>
          </div>
        </div>

        {/* Card Settings / Security */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <div className="glass-panel" style={{ flex: 1 }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 <button className="flex-between" style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '10px', background: 'none', cursor: 'pointer', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Lock size={16} className="text-secondary" />
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>Freeze Vault Card</span>
                    </div>
                    <ChevronRight size={14} className="text-muted" />
                 </button>
                 <button className="flex-between" style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '10px', background: 'none', cursor: 'pointer', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <ShieldCheck size={16} className="text-secondary" />
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>Reset PIN</span>
                    </div>
                    <ChevronRight size={14} className="text-muted" />
                 </button>
              </div>
           </div>

           <div className="glass-panel" style={{ flex: 1 }}>
              <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Card History</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {[
                   { name: 'Apple Store', date: 'Jul 12', amount: -199.00 },
                   { name: 'Uber Technologies', date: 'Jul 10', amount: -24.50 },
                   { name: 'Amazon Web Svcs', date: 'Jul 08', amount: -12.00 }
                 ].map((t, i) => (
                   <div key={i} className="flex-between">
                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                       <div style={{ padding: '0.5rem', background: 'var(--bg-main)', borderRadius: '6px' }}>
                         <LayoutGrid size={14} className="text-muted" />
                       </div>
                       <div>
                         <p style={{ fontSize: '13px', fontWeight: 700 }}>{t.name}</p>
                         <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t.date}</p>
                       </div>
                     </div>
                     <p style={{ fontSize: '13px', fontWeight: 700 }}>{formatCurrency(t.amount * conversionRate, currency)}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
