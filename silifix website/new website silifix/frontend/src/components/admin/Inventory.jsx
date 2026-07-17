import React, { useState } from 'react';
import { getDb, adjustStock } from '../../services/mockDb';
import { Plus, ArrowDownUp, AlertTriangle, Layers, ShieldCheck } from 'lucide-react';

function Inventory({ dbVer, triggerDbRefresh, userRole, activeCompanyId }) {
  const db = getDb();
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  
  // Filter products by selected active company
  const companyProducts = db.products.filter(p => p.companyId === activeCompanyId);

  const [adjustData, setAdjustData] = useState({
    productId: '',
    qty: ''
  });

  // Sync adjustments modal with active company products
  React.useEffect(() => {
    if (companyProducts.length > 0) {
      setAdjustData(prev => ({ ...prev, productId: companyProducts[0].id }));
    }
  }, [activeCompanyId, showAdjustModal]);

  const handleAdjustSubmit = (e) => {
    e.preventDefault();
    if (!adjustData.qty) return;

    adjustStock(adjustData.productId, Number(adjustData.qty));
    triggerDbRefresh();
    setShowAdjustModal(false);
    setAdjustData(prev => ({ ...prev, qty: '' }));
    alert('Stock updated successfully in database.');
  };

  const isStoreMgrOrAdmin = userRole === 'Admin' || userRole === 'Store Manager';

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Inventory Systems (ERP)</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Review stock levels in real-time. System automatically calculates Box quantities to Piece counts.</p>
        </div>

        {/* Adjust button */}
        {isStoreMgrOrAdmin && (
          <button
            onClick={() => setShowAdjustModal(true)}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow"
          >
            <Plus size={14} className="mr-1.5" /> Adjust Stock Level
          </button>
        )}
      </div>

      {/* Inventory Table */}
      <div className="glass-panel dark:glass-panel-dark rounded-2xl border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-250 dark:border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-500">
              <th className="p-4">SKU / Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">HSN Code</th>
              <th className="p-4 text-center">Unit</th>
              <th className="p-4 text-center">Pcs / Box</th>
              <th className="p-4 text-right">Current Stock (Boxes)</th>
              <th className="p-4 text-right">Current Pieces</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
            {companyProducts.map(p => {
              const totalPcs = p.stockBoxes * p.piecesPerBox;
              const isLowStock = p.stockBoxes < 20;
              return (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-slate-850 dark:text-slate-100">{p.name}</p>
                      <p className="font-mono text-[10px] text-slate-400 mt-0.5">{p.sku}</p>
                    </div>
                  </td>
                  <td className="p-4">{p.category}</td>
                  <td className="p-4 font-mono">{p.hsn}</td>
                  <td className="p-4 text-center">{p.unit}</td>
                  <td className="p-4 text-center font-semibold">{p.piecesPerBox}</td>
                  <td className="p-4 text-right font-extrabold text-slate-900 dark:text-white">
                    {p.stockBoxes}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-slate-900 dark:text-white">
                    {totalPcs.toLocaleString('en-IN')} Pcs
                  </td>
                  <td className="p-4 text-center">
                    {isLowStock ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900">
                        <AlertTriangle size={8} className="mr-1 animate-pulse" /> LOW STOCK
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300">
                        <ShieldCheck size={8} className="mr-1" /> ACTIVE
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Manual Stock Adjust Modal */}
      {showAdjustModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAdjustSubmit} className="glass-panel dark:glass-panel-dark border p-6 rounded-2xl max-w-sm w-full shadow-2xl space-y-4 text-xs">
            <h2 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
              <ArrowDownUp size={16} className="mr-1.5 text-blue-500" /> Restock / Adjust Inventory
            </h2>
            
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Select Product</label>
              <select
                value={adjustData.productId}
                onChange={(e) => setAdjustData(prev => ({ ...prev, productId: e.target.value }))}
                className="w-full border rounded p-2 bg-white dark:bg-slate-900 text-slate-850 dark:text-slate-100 border-slate-350 dark:border-slate-700"
              >
                {companyProducts.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Adjust Quantity (use +ve to add, -ve to deduct)</label>
              <input 
                type="number" 
                value={adjustData.qty}
                onChange={(e) => setAdjustData(prev => ({ ...prev, qty: e.target.value }))}
                required
                placeholder="e.g. 50"
                className="w-full border rounded p-2 bg-white dark:bg-slate-900 text-slate-850 dark:text-slate-100 border-slate-350 dark:border-slate-700"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t dark:border-slate-800">
              <button 
                type="button" 
                onClick={() => setShowAdjustModal(false)}
                className="px-4 py-2 border rounded bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded font-bold"
              >
                Save Adjustment
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}

export default Inventory;
