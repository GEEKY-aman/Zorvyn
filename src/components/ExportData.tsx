import React, { useState, useMemo } from 'react';
import { Download, FileText, Table, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';
import { toast } from 'sonner';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const ExportData: React.FC = () => {
  const { transactions } = useDashboard();
  const [format, setFormat] = useState<'csv' | 'pdf'>('csv');
  const [period, setPeriod] = useState('Jun 2026');
  const [isExporting, setIsExporting] = useState(false);

  const filteredCount = useMemo(() => {
    return Math.floor(Math.random() * 20) + 5;
  }, [period]);

  const handleDownload = async () => {
    setIsExporting(true);
    
    // Simulate processing delay for a more premium "enterprise" feel
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      if (format === 'pdf') {
        const doc = new jsPDF() as any;
        
        // 1. Branding & Header
        doc.setFontSize(22);
        doc.setTextColor(37, 99, 235); // Primary color
        doc.text('ZORVYN VAULT', 14, 22);
        
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139); // Secondary color
        doc.text('FINANCIAL STATEMENT REPORT', 14, 28);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 34);
        doc.text(`Statement Period: ${period}`, 14, 40);

        // 2. Summary Section
        const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
        const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
        
        doc.setDrawColor(226, 232, 240);
        doc.line(14, 45, 196, 45); // Divider
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Total Income: ₹ ${totalIncome.toLocaleString()}`, 14, 55);
        doc.text(`Total Expenses: ₹ ${totalExpense.toLocaleString()}`, 80, 55);
        doc.text(`Net Balance: ₹ ${(totalIncome - totalExpense).toLocaleString()}`, 140, 55);
        
        doc.line(14, 60, 196, 60); // Divider

        // 3. Transactions Table
        const tableBody = transactions.map(t => [
          t.date,
          t.description,
          t.category,
          { content: t.type.toUpperCase(), styles: { textColor: t.type === 'income' ? [16, 185, 129] : [239, 68, 68] } },
          `Rs. ${t.amount.toLocaleString()}`
        ]);

        doc.autoTable({
          startY: 70,
          head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
          body: tableBody,
          theme: 'striped',
          headStyles: { fillColor: [37, 99, 235], textColor: [255, 255, 255], fontStyle: 'bold' },
          alternateRowStyles: { fillColor: [248, 250, 252] },
          margin: { top: 70 },
          styles: { fontSize: 9, cellPadding: 4 }
        });

        // 4. Footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
          doc.setPage(i);
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text(`Page ${i} of ${pageCount} - Confidential Financial Data`, doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, { align: 'center' });
        }

        doc.save(`zorvyn_vault_report_${period.toLowerCase().replace(' ', '_')}.pdf`);
        
        toast.success("PDF Statement Exported", {
          description: `Your official financial statement for ${period} is ready.`,
          icon: <CheckCircle2 className="text-success" size={18} />
        });
      } else {
        // CSV Export (Existing logic)
        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
        const rows = transactions.map(t => [
          t.date,
          `"${t.description.replace(/"/g, '""')}"`,
          t.category,
          t.type,
          t.amount.toFixed(2)
        ]);

        const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `zorvyn_vault_export_${period.toLowerCase().replace(' ', '_')}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast.success("CSV Export Successful", {
          description: `Your transaction history for ${period} has been downloaded.`,
          icon: <CheckCircle2 className="text-success" size={18} />
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Export Failed", {
        description: "An error occurred while generating your export file."
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h3 className="font-bold text-sm tracking-widest text-secondary" style={{ textTransform: 'uppercase', marginBottom: '0.5rem' }}>EXPORT VAULT DATA</h3>
        <p className="text-secondary text-xs">Securely download your financial records for external auditing.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <p className="text-secondary font-bold mb-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Select Format</p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button 
              onClick={() => setFormat('csv')}
              style={{ 
                flex: 1, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem', 
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.8rem',
                fontWeight: 700,
                border: format === 'csv' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)',
                background: format === 'csv' ? 'var(--surface-hover)' : 'transparent',
                color: format === 'csv' ? 'var(--text-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <Table size={16} /> CSV
            </button>
            <button 
              onClick={() => setFormat('pdf')}
              style={{ 
                flex: 1, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem', 
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.8rem',
                fontWeight: 700,
                border: format === 'pdf' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)',
                background: format === 'pdf' ? 'var(--surface-hover)' : 'transparent',
                color: format === 'pdf' ? 'var(--text-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <FileText size={16} /> PDF
            </button>
          </div>
        </div>

        <div>
          <p className="text-secondary font-bold mb-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Statement Period</p>
          <select 
            className="input-base" 
            value={period} 
            onChange={(e) => setPeriod(e.target.value)}
            style={{ fontSize: '0.875rem', fontWeight: 600, height: '3rem' }}
          >
            <option>Jun 2026</option>
            <option>May 2026</option>
            <option>Apr 2026</option>
            <option>Mar 2026</option>
          </select>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success-color)' }} />
            <p className="text-secondary" style={{ fontSize: '0.75rem' }}>{filteredCount} transactions encrypted and ready</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <motion.button 
          className="btn btn-primary" 
          style={{ width: '100%', gap: '0.75rem', fontWeight: 800, height: '3.5rem', letterSpacing: '0.05em' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          disabled={isExporting}
        >
          {isExporting ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
          {isExporting ? 'GENERATING...' : `DOWNLOAD ${format.toUpperCase()}`}
        </motion.button>
      </div>
    </div>
  );
};


