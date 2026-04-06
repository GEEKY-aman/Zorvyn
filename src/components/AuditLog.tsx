import React from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Activity,
  History
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AuditLog: React.FC = () => {
  const events = [
    { id: 1, type: 'success', text: 'Backup completed successfully', time: '12m ago' },
    { id: 2, type: 'info', text: 'New entry logged in General ledger', time: '2h ago' },
    { id: 3, type: 'warning', text: 'Rate limit threshold approaching', time: '4h ago' },
    { id: 4, type: 'success', text: 'Admin role granted to Sahil Dev', time: 'Yesterday' },
  ];

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.4rem', background: 'var(--primary-100)', color: 'var(--primary-600)', borderRadius: '6px' }}>
            <Activity size={16} />
          </div>
          <h3 style={{ fontSize: '14px', fontWeight: 700 }}>AUDIT LOG</h3>
        </div>
        <button className="btn-icon">
          <History size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ 
              display: 'flex', 
              gap: '1rem', 
              paddingBottom: '1rem', 
              borderBottom: index !== events.length - 1 ? '1px solid var(--border-subtle)' : 'none' 
            }}
          >
            <div style={{ marginTop: '2px' }}>
              {event.type === 'success' && <CheckCircle2 size={14} className="text-success" />}
              {event.type === 'warning' && <AlertCircle size={14} className="text-danger" />}
              {event.type === 'info' && <ShieldCheck size={14} className="text-secondary" />}
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 500 }}>{event.text}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{event.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <button 
        className="btn-outline" 
        style={{ width: '100%', marginTop: 'auto', fontSize: '11px', fontWeight: 700, padding: '0.625rem' }}
      >
        VIEW SYSTEM LOGS
      </button>
    </div>
  );
};
