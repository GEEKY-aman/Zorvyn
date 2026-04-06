import { DashboardProvider } from './context/DashboardContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardOverview } from './views/DashboardOverview';
import { Transactions } from './views/Transactions';
import { Analytics } from './views/Analytics';
import { Cards } from './views/Cards';
import { AuditLog } from './components/AuditLog';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

const AppContent = () => {
  return (
    <div className="app-wrapper">
      <Sidebar />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100vh', overflow: 'hidden' }}>
        <Header />
        
        <main className="main-content" style={{ overflowY: 'auto' }}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              <Route path="/dashboard" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DashboardOverview />
                </motion.div>
              } />

              <Route path="/transactions" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Transactions />
                </motion.div>
              } />

              <Route path="/analytics" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Analytics />
                </motion.div>
              } />

              <Route path="/cards" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Cards />
                </motion.div>
              } />

              <Route path="/audit" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel"
                >
                  <AuditLog />
                </motion.div>
              } />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AnimatePresence>
          
          <div style={{ height: '6rem' }} />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <DashboardProvider>
        <Toaster position="bottom-right" richColors theme="system" />
        <AppContent />
      </DashboardProvider>
    </BrowserRouter>
  );
}

export default App;
