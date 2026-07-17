import React from 'react';
import { getDb } from '../../services/mockDb';
import { 
  TrendingUp, 
  Users, 
  Package, 
  Briefcase, 
  AlertTriangle, 
  FileText, 
  BadgeIndianRupee 
} from 'lucide-react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard({ dbVer, activeCompanyId }) {
  const db = getDb();

  // Filter db lists by selected Company ID
  const companyInvoices = db.invoices.filter(i => i.companyId === activeCompanyId);
  const companyCustomers = db.customers.filter(c => c.companyId === activeCompanyId);
  const companyProducts = db.products.filter(p => p.companyId === activeCompanyId);
  const companyLeads = db.leads.filter(l => l.companyId === activeCompanyId);
  const companyQuotations = db.quotations.filter(q => q.companyId === activeCompanyId);
  const companyPayments = db.payments.filter(p => p.companyId === activeCompanyId);
  const companyExpenses = db.expenses.filter(e => e.companyId === activeCompanyId);

  // Calculations based on filtered company
  const totalSalesVal = companyInvoices.reduce((acc, curr) => acc + curr.grandTotal, 0);
  const totalCustomers = companyCustomers.length;
  const totalProducts = companyProducts.length;
  const totalLeads = companyLeads.length;
  
  const pendingQuotes = companyQuotations.filter(q => q.status === 'Active').length;
  
  const totalPaid = companyPayments.reduce((acc, curr) => acc + curr.amount, 0);
  const pendingPaymentsVal = totalSalesVal - totalPaid;
  
  const lowStockProducts = companyProducts.filter(p => p.stockBoxes < 20);
  const lowStockAlerts = lowStockProducts.length;

  // Chart 1: Monthly Sales (Filtered scaling simulation)
  const lineChartData = {
    labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Monthly Revenue (₹)',
        data: [
          Math.round(totalSalesVal * 0.4),
          Math.round(totalSalesVal * 0.6),
          Math.round(totalSalesVal * 0.75),
          Math.round(totalSalesVal * 0.9),
          Math.round(totalSalesVal * 0.85),
          totalSalesVal
        ],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  // Chart 2: Leads by Status
  const statusCounts = { New: 0, Contacted: 0, 'Follow-up': 0, 'Quotation Sent': 0, Won: 0, Lost: 0 };
  companyLeads.forEach(l => {
    if (statusCounts[l.status] !== undefined) {
      statusCounts[l.status]++;
    }
  });

  const doughnutChartData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: [
          '#60a5fa', // New - blue
          '#f59e0b', // Contacted - amber
          '#a78bfa', // Follow-up - purple
          '#ec4899', // Quotation Sent - pink
          '#10b981', // Won - emerald
          '#ef4444'  // Lost - red
        ],
        borderWidth: 1,
      }
    ]
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Admin Dashboard Overview</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Real-time telemetry of lead pipelines, invoice totals, and manufacturing stock levels.</p>
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Widget 1: Total Sales */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border flex items-center space-x-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
            <BadgeIndianRupee size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Total Sales</p>
            <h3 className="text-xl font-bold mt-0.5">₹{totalSalesVal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
          </div>
        </div>

        {/* Widget 2: Pending Payments */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border flex items-center space-x-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-950/65 text-amber-600 dark:text-amber-400 rounded-xl">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Pending Payments</p>
            <h3 className="text-xl font-bold mt-0.5">₹{pendingPaymentsVal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
          </div>
        </div>

        {/* Widget 3: Total Leads */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border flex items-center space-x-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 rounded-xl">
            <Users size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Active Leads</p>
            <h3 className="text-xl font-bold mt-0.5">{totalLeads}</h3>
          </div>
        </div>

        {/* Widget 4: Low Stock Alert */}
        <div className={`glass-card dark:glass-card-dark p-6 rounded-2xl border flex items-center space-x-4 ${lowStockAlerts > 0 ? 'border-red-500/20 bg-red-500/5' : ''}`}>
          <div className={`p-3 rounded-xl ${lowStockAlerts > 0 ? 'bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400' : 'bg-green-100 dark:bg-green-950 text-green-600'}`}>
            <AlertTriangle size={22} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Low Stock SKUs</p>
            <h3 className={`text-xl font-bold mt-0.5 ${lowStockAlerts > 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white'}`}>{lowStockAlerts}</h3>
          </div>
        </div>

      </div>

      {/* Secondary Mini Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card dark:glass-card-dark p-4 rounded-xl border flex justify-between items-center text-xs">
          <span className="text-slate-500 font-semibold">Total Customer Base</span>
          <span className="font-bold flex items-center"><Users size={14} className="mr-1 text-blue-500" /> {totalCustomers}</span>
        </div>
        <div className="glass-card dark:glass-card-dark p-4 rounded-xl border flex justify-between items-center text-xs">
          <span className="text-slate-500 font-semibold">Total Product Lines</span>
          <span className="font-bold flex items-center"><Package size={14} className="mr-1 text-blue-500" /> {totalProducts}</span>
        </div>
        <div className="glass-card dark:glass-card-dark p-4 rounded-xl border flex justify-between items-center text-xs">
          <span className="text-slate-500 font-semibold">Pending Quotes</span>
          <span className="font-bold flex items-center"><FileText size={14} className="mr-1 text-blue-500" /> {pendingQuotes}</span>
        </div>
      </div>

      {/* Charts Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue line chart */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border lg:col-span-2">
          <h3 className="text-sm font-bold mb-4">Revenue Trend (Last 6 Months)</h3>
          <div className="h-64 flex items-center justify-center">
            <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Lead breakdown Doughnut */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border">
          <h3 className="text-sm font-bold mb-4">Lead Status Pipeline</h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={doughnutChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

      </div>

      {/* Warnings & Audit Log split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Low stock indicators */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border">
          <h3 className="text-sm font-bold mb-3 flex items-center text-red-650 dark:text-red-400">
            <AlertTriangle size={16} className="mr-1.5" /> Low Stock Alerts
          </h3>
          <div className="space-y-3">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">All items are sufficiently stocked.</p>
            ) : (
              lowStockProducts.map(p => (
                <div key={p.id} className="flex justify-between items-center p-3 rounded-lg bg-red-500/5 border border-red-500/10 text-xs">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{p.name}</p>
                    <p className="font-mono text-slate-400 text-[10px] mt-0.5">{p.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-red-600 dark:text-red-400">{p.stockBoxes} Boxes</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{p.stockBoxes * p.piecesPerBox} Pieces</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Audit Logs */}
        <div className="glass-card dark:glass-card-dark p-6 rounded-2xl border">
          <h3 className="text-sm font-bold mb-3">Recent Security & System Logs</h3>
          <div className="space-y-2.5 max-h-60 overflow-y-auto">
            {db.auditLogs.slice(0, 5).map((log, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/50 border dark:border-slate-800 text-[11px] flex justify-between">
                <div>
                  <span className="font-semibold text-blue-600 dark:text-blue-400 px-1 rounded bg-blue-100 dark:bg-blue-900/40 mr-1.5 uppercase text-[9px]">{log.user}</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{log.action}:</span>
                  <span className="text-slate-500 dark:text-slate-400 ml-1">{log.details}</span>
                </div>
                <span className="text-[9px] text-slate-400 whitespace-nowrap self-center">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
