import React, { useState } from 'react';
import { getDb } from '../../services/mockDb';
import { 
  FileSpreadsheet, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  Layers, 
  UserSquare2 
} from 'lucide-react';

function Reports({ dbVer, userRole, activeCompanyId }) {
  const db = getDb();
  const [activeReport, setActiveReport] = useState('sales');

  // Filter db lists by selected active company
  const companyInvoices = db.invoices.filter(i => i.companyId === activeCompanyId);
  const companyProducts = db.products.filter(p => p.companyId === activeCompanyId);
  const companyCustomers = db.customers.filter(c => c.companyId === activeCompanyId);
  const companyPayments = db.payments.filter(p => p.companyId === activeCompanyId);
  const companyExpenses = db.expenses.filter(e => e.companyId === activeCompanyId);

  // Calculations
  const salesTotal = companyInvoices.reduce((acc, c) => acc + c.grandTotal, 0);
  const taxableTotal = companyInvoices.reduce((acc, c) => acc + c.subtotal, 0);
  const cgstTotal = companyInvoices.reduce((acc, c) => acc + c.cgst, 0);
  const sgstTotal = companyInvoices.reduce((acc, c) => acc + c.sgst, 0);
  const igstTotal = companyInvoices.reduce((acc, c) => acc + c.igst, 0);
  
  const totalPaid = companyPayments.reduce((acc, c) => acc + c.amount, 0);
  const outstandingPayments = salesTotal - totalPaid;
  
  const expenseTotal = companyExpenses.reduce((acc, c) => acc + c.amount, 0);
  
  // Purchases (mocking supplier purchases)
  const purchaseTotal = activeCompanyId === '2' ? 12000 : 42000; 
  
  const netProfit = taxableTotal - expenseTotal - (purchaseTotal / 1.18);

  const reportOptions = [
    { id: 'sales', name: 'Sales & GST Report', icon: <TrendingUp size={16} /> },
    { id: 'stock', name: 'Stock Report', icon: <Layers size={16} /> },
    { id: 'ledger', name: 'Customer Ledgers', icon: <UserSquare2 size={16} /> },
    { id: 'pl', name: 'Profit & Loss Statement', icon: <PiggyBank size={16} /> }
  ];

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="no-print">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">ERP Accounting & Reports</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Generate statements, tax logs, and general ledgers for audited corporate accounting.</p>
      </div>

      {/* Button options selector */}
      <div className="flex flex-wrap gap-2 border-b dark:border-slate-800 pb-4 no-print">
        {reportOptions.map(rep => (
          <button
            key={rep.id}
            onClick={() => setActiveReport(rep.id)}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold rounded-lg border transition ${
              activeReport === rep.id 
                ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                : 'bg-white/40 dark:bg-slate-900/40 text-slate-650 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {rep.icon}
            <span>{rep.name}</span>
          </button>
        ))}
        <button 
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.print(); }} 
          className="px-4 py-2 text-xs font-bold rounded-lg border bg-slate-900 text-white border-slate-950 ml-auto hover:bg-slate-800"
        >
          Print Statement
        </button>
      </div>

      {/* Report Tables wrapper */}
      <div className="glass-panel dark:glass-panel-dark rounded-2xl border p-6 print-shadow-none text-left">
        
        {/* Sales & GST Report */}
        {activeReport === 'sales' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-sm">Monthly GST Liability Ledger (FY 2026-27)</h3>
              <span className="text-[10px] font-mono text-slate-450">Billed: INR</span>
            </div>
            
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 font-bold border-b border-black text-slate-500 text-[10px]">
                  <th className="p-2">Date</th>
                  <th className="p-2">Invoice ID</th>
                  <th className="p-2">Customer</th>
                  <th className="p-2 text-right">Taxable Subtotal</th>
                  <th className="p-2 text-right">CGST</th>
                  <th className="p-2 text-right">SGST</th>
                  <th className="p-2 text-right">IGST</th>
                  <th className="p-2 text-right">Invoice Value</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {companyInvoices.map(inv => (
                  <tr key={inv.id}>
                    <td className="p-2">{inv.date}</td>
                    <td className="p-2 font-mono font-bold text-blue-600">{inv.id}</td>
                    <td className="p-2 font-bold">{inv.customerName}</td>
                    <td className="p-2 text-right font-mono">₹{inv.subtotal.toLocaleString('en-IN')}.00</td>
                    <td className="p-2 text-right font-mono">₹{inv.cgst.toLocaleString('en-IN')}.00</td>
                    <td className="p-2 text-right font-mono">₹{inv.sgst.toLocaleString('en-IN')}.00</td>
                    <td className="p-2 text-right font-mono">₹{inv.igst.toLocaleString('en-IN')}.00</td>
                    <td className="p-2 text-right font-mono font-bold">₹{inv.grandTotal.toLocaleString('en-IN')}.00</td>
                  </tr>
                ))}
                
                {/* Summary Row */}
                <tr className="bg-slate-50 dark:bg-slate-900 border-t border-black font-extrabold text-slate-900 dark:text-white">
                  <td colSpan="3" className="p-2 uppercase text-[9px] text-right">Audit Totals</td>
                  <td className="p-2 text-right font-mono">₹{taxableTotal.toLocaleString('en-IN')}.00</td>
                  <td className="p-2 text-right font-mono">₹{cgstTotal.toLocaleString('en-IN')}.00</td>
                  <td className="p-2 text-right font-mono">₹{sgstTotal.toLocaleString('en-IN')}.00</td>
                  <td className="p-2 text-right font-mono">₹{igstTotal.toLocaleString('en-IN')}.00</td>
                  <td className="p-2 text-right font-mono">₹{salesTotal.toLocaleString('en-IN')}.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Stock report levels */}
        {activeReport === 'stock' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-sm">ERP Stock Balance Audit</h3>
              <span className="text-[10px] text-slate-400 font-mono">Auto Pieces calculated</span>
            </div>

            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 font-bold border-b border-black text-slate-500 text-[10px]">
                  <th className="p-2">SKU / Product Name</th>
                  <th className="p-2">Category</th>
                  <th className="p-2 text-center">Unit</th>
                  <th className="p-2 text-right">Boxes Stocked</th>
                  <th className="p-2 text-right">Pcs/Box</th>
                  <th className="p-2 text-right">Total Piece Stocks</th>
                  <th className="p-2 text-center">Safety Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {companyProducts.map(p => {
                  const totalPcs = p.stockBoxes * p.piecesPerBox;
                  const isLow = p.stockBoxes < 20;
                  return (
                    <tr key={p.id}>
                      <td className="p-2">
                        <p className="font-bold">{p.name}</p>
                        <p className="font-mono text-[9px] text-slate-400">{p.sku}</p>
                      </td>
                      <td className="p-2">{p.category}</td>
                      <td className="p-2 text-center">{p.unit}</td>
                      <td className="p-2 text-right font-bold">{p.stockBoxes} Box</td>
                      <td className="p-2 text-right">{p.piecesPerBox}</td>
                      <td className="p-2 text-right font-mono font-bold">{totalPcs.toLocaleString('en-IN')} Nos</td>
                      <td className="p-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${isLow ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {isLow ? 'LOW STOCK' : 'ADEQUATE'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Customer Ledger */}
        {activeReport === 'ledger' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-sm">Customer General Ledger & Outstandings</h3>
              <span className="text-[10px] text-slate-400 font-mono">Invoice balances</span>
            </div>

            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 font-bold border-b border-black text-slate-500 text-[10px]">
                  <th className="p-2">Client ID</th>
                  <th className="p-2">Company Name</th>
                  <th className="p-2">GSTIN ID</th>
                  <th className="p-2">Contact details</th>
                  <th className="p-2 text-right">Outstanding Balances (₹)</th>
                  <th className="p-2 text-center">Credit Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {companyCustomers.map(c => (
                  <tr key={c.id}>
                    <td className="p-2 font-mono font-bold text-slate-400">{c.id}</td>
                    <td className="p-2 font-bold">{c.companyName}</td>
                    <td className="p-2 font-mono">{c.gstin}</td>
                    <td className="p-2">{c.phone} / {c.email}</td>
                    <td className="p-2 text-right font-mono font-bold text-slate-900 dark:text-white">₹{c.balance.toLocaleString('en-IN')}.00</td>
                    <td className="p-2 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${c.balance > 25000 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {c.balance > 25000 ? 'REVIEW DEBT' : 'EXCELLENT'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* P&L Statement */}
        {activeReport === 'pl' && (
          <div className="space-y-6 max-w-xl mx-auto">
            <div className="text-center border-b pb-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider">Profit & Loss Statement</h3>
              <p className="text-[10px] text-slate-450 mt-1">Generated: FY 2026-27 (Year-to-date)</p>
            </div>

            <div className="space-y-4">
              
              {/* Income */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Operating Revenue (Income)</h4>
                <div className="flex justify-between border-b pb-1">
                  <span>Gross Taxable Sales Billable</span>
                  <span className="font-mono font-bold text-green-600">₹{taxableTotal.toLocaleString('en-IN')}.00</span>
                </div>
              </div>

              {/* Cost of Goods Sold */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Direct Material Costs (Cost of Goods)</h4>
                <div className="flex justify-between border-b pb-1">
                  <span>Raw Chemical Imports / Supplier Purchases</span>
                  <span className="font-mono font-bold text-red-650">₹{(purchaseTotal / 1.18).toLocaleString('en-IN', { maximumFractionDigits: 0 })}.00</span>
                </div>
              </div>

              {/* Expenses */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Operating Expenses</h4>
                {companyExpenses.map(e => (
                  <div key={e.id} className="flex justify-between text-[11px] pl-3 text-slate-500 border-b border-dashed pb-0.5">
                    <span>{e.category} ({e.description})</span>
                    <span className="font-mono">₹{e.amount.toLocaleString('en-IN')}.00</span>
                  </div>
                ))}
                <div className="flex justify-between border-b pb-1 pt-1 font-bold">
                  <span>Total Expenses</span>
                  <span className="font-mono text-red-650">₹{expenseTotal.toLocaleString('en-IN')}.00</span>
                </div>
              </div>

              {/* Net profits */}
              <div className="pt-4 border-t-2 border-black flex justify-between items-center text-sm font-extrabold">
                <span>NET OPERATING PROFIT (EBIT)</span>
                <span className={`font-mono ${netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                  ₹{netProfit.toLocaleString('en-IN', { maximumFractionDigits: 0 })}.00
                </span>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default Reports;
