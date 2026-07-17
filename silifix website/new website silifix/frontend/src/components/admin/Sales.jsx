import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDb, createInvoiceFromQuotation, saveInvoice } from '../../services/mockDb';
import { FileText, Printer, ClipboardPlus, Plus, X, Trash2, ArrowRight } from 'lucide-react';

function Sales({ dbVer, triggerDbRefresh, userRole, activeCompanyId }) {
  const db = getDb();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('invoices');
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);

  // Filter invoices, quotations, and challans by active company
  const companyInvoices = db.invoices.filter(i => i.companyId === activeCompanyId);
  const companyQuotations = db.quotations.filter(q => q.companyId === activeCompanyId);
  const companyChallans = db.challans.filter(dc => dc.companyId === activeCompanyId);

  // New Invoice State Form
  const [invoiceData, setInvoiceData] = useState({
    companyId: activeCompanyId, // Billing Company
    customerName: '',
    customerGstin: '',
    billingAddress: '',
    stateCode: '27', // Default Maharashtra
    transport: '500',
    date: new Date().toISOString().split('T')[0],
    items: [
      { productId: '', boxQty: '2', rate: '1560' }
    ]
  });

  // Set the default product when invoice form is opened or company changes
  useEffect(() => {
    const companyProducts = db.products.filter(p => p.companyId === invoiceData.companyId);
    if (companyProducts.length > 0) {
      setInvoiceData(prev => {
        const updatedItems = [...prev.items];
        updatedItems[0].productId = companyProducts[0].id;
        return { ...prev, items: updatedItems };
      });
    }
  }, [invoiceData.companyId, showInvoiceForm]);

  // Sync state if active company selection in header changes
  useEffect(() => {
    setInvoiceData(prev => ({ ...prev, companyId: activeCompanyId }));
  }, [activeCompanyId]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleConvertToInvoice = (qtnId) => {
    const quote = db.quotations.find(q => q.id === qtnId);
    if (!quote) return;
    
    // Auto-detect billing customer details
    const defaultCustDetails = {
      gstin: quote.customerGstin || '27BBBBB2222B1Z2',
      address: 'Consignee Delivery Address Portal',
      stateCode: quote.customerGstin ? quote.customerGstin.substring(0, 2) : '27'
    };
    
    const newInvoice = createInvoiceFromQuotation(qtnId, defaultCustDetails);
    triggerDbRefresh();
    if (newInvoice) {
      alert(`Quotation ${qtnId} converted successfully to Invoice ${newInvoice.id} & Delivery Challan. Stock auto-deducted!`);
      setActiveTab('invoices');
    }
  };

  // Manual Invoice Functions
  const handleItemChange = (index, field, value) => {
    const updated = [...invoiceData.items];
    updated[index][field] = value;
    
    // Auto populate rate
    if (field === 'productId') {
      const prod = db.products.find(p => p.id === value);
      if (prod) {
        updated[index]['rate'] = prod.sku.includes('WT') ? '1560' : '1500';
      }
    }
    
    setInvoiceData({ ...invoiceData, items: updated });
  };

  const addInvoiceItem = () => {
    const companyProducts = db.products.filter(p => p.companyId === invoiceData.companyId);
    const defaultProdId = companyProducts.length > 0 ? companyProducts[0].id : '1';
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { productId: defaultProdId, boxQty: '1', rate: '1500' }]
    });
  };

  const removeInvoiceItem = (index) => {
    const updated = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: updated });
  };

  const handleSaveInvoice = (e) => {
    e.preventDefault();
    if (!invoiceData.customerName || !invoiceData.customerGstin || invoiceData.items.length === 0) {
      alert('Please fill out all required invoice details.');
      return;
    }

    // Save with the specific selected billing company
    const saved = saveInvoice(invoiceData, invoiceData.companyId);
    triggerDbRefresh();
    setShowInvoiceForm(false);
    
    // Reset form
    setInvoiceData({
      companyId: activeCompanyId,
      customerName: '',
      customerGstin: '',
      billingAddress: '',
      stateCode: '27',
      transport: '500',
      date: new Date().toISOString().split('T')[0],
      items: [{ productId: '', boxQty: '2', rate: '1560' }]
    });
    
    alert(`Manual GST Invoice ${saved.id} and Delivery Challan generated. Stock levels decremented!`);
    setActiveTab('invoices');
  };

  const canCreateDocs = userRole === 'Admin' || userRole === 'Sales' || userRole === 'Accountant';
  const activeCompanies = db.companies.filter(c => c.isActive);
  const companyProducts = db.products.filter(p => p.companyId === invoiceData.companyId);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Sales Desk & Billing</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Generate legal GST invoices, delivery challans, and customer quotes. Inventory deductions execute atomically.</p>
        </div>

        {canCreateDocs && (
          <button
            onClick={() => setShowInvoiceForm(true)}
            className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow transition"
          >
            <Plus size={14} className="mr-1.5" /> Create Manual Invoice
          </button>
        )}
      </div>

      {/* Tabs Menu */}
      <div className="flex space-x-2 border-b dark:border-slate-800 pb-px no-print">
        <button
          onClick={() => handleTabChange('invoices')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'invoices' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-450 hover:text-slate-850 dark:hover:text-white'
          }`}
        >
          GST Invoices ({companyInvoices.length})
        </button>
        <button
          onClick={() => handleTabChange('quotations')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'quotations' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-455 hover:text-slate-850 dark:hover:text-white'
          }`}
        >
          Quotations ({companyQuotations.length})
        </button>
        <button
          onClick={() => handleTabChange('challans')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'challans' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-455 hover:text-slate-850 dark:hover:text-white'
          }`}
        >
          Delivery Challans ({companyChallans.length})
        </button>
      </div>

      {/* Lists */}
      <div className="glass-panel dark:glass-panel-dark rounded-2xl border overflow-hidden no-print">
        
        {/* GST Invoices List */}
        {activeTab === 'invoices' && (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-500">
                <th className="p-4">Invoice No</th>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Billing Date</th>
                <th className="p-4 text-right">Items Count</th>
                <th className="p-4 text-right">Grand Total (GST Inc)</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
              {companyInvoices.length === 0 ? (
                <tr><td colSpan="7" className="p-8 text-center text-slate-400">No Invoices generated for this company.</td></tr>
              ) : (
                companyInvoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400">{inv.id}</td>
                    <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{inv.customerName}</td>
                    <td className="p-4">{inv.date}</td>
                    <td className="p-4 text-right">{inv.items.length}</td>
                    <td className="p-4 text-right font-extrabold text-slate-900 dark:text-white">₹{inv.grandTotal.toLocaleString('en-IN')}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                        inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-105 text-amber-700 bg-amber-500/10'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => navigate(`/admin/sales/invoice/${inv.id}`)}
                        className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold rounded text-blue-600 dark:text-blue-400 border border-blue-600/30 hover:bg-blue-500/5 transition"
                      >
                        <Printer size={10} className="mr-1" /> View / Print PDF
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {/* Quotations List */}
        {activeTab === 'quotations' && (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-500">
                <th className="p-4">Quotation No</th>
                <th className="p-4">Customer / Lead</th>
                <th className="p-4">Issue Date</th>
                <th className="p-4 text-right">Items Count</th>
                <th className="p-4 text-right">Estimated Total</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
              {companyQuotations.length === 0 ? (
                <tr><td colSpan="7" className="p-8 text-center text-slate-400">No active quotations for this company.</td></tr>
              ) : (
                companyQuotations.map(qtn => (
                  <tr key={qtn.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="p-4 font-mono font-bold text-pink-600 dark:text-pink-400">{qtn.id}</td>
                    <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{qtn.customerName}</td>
                    <td className="p-4">{qtn.date}</td>
                    <td className="p-4 text-right">{qtn.items.length}</td>
                    <td className="p-4 text-right font-extrabold text-slate-900 dark:text-white">₹{qtn.grandTotal.toLocaleString('en-IN')}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                        qtn.status === 'Invoiced' ? 'bg-slate-100 text-slate-500' : 'bg-pink-100 text-pink-700'
                      }`}>
                        {qtn.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {qtn.status === 'Active' && canCreateDocs ? (
                        <button 
                          onClick={() => handleConvertToInvoice(qtn.id)}
                          className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold rounded text-white bg-blue-600 hover:bg-blue-700 transition"
                        >
                          Convert to Invoice <ArrowRight size={10} className="ml-1" />
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-semibold italic">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {/* Delivery Challans List */}
        {activeTab === 'challans' && (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-500">
                <th className="p-4">Challan No</th>
                <th className="p-4">Linked Invoice</th>
                <th className="p-4">Consignee Name</th>
                <th className="p-4">Delivery Date</th>
                <th className="p-4 text-right">Items Dispatched</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
              {companyChallans.length === 0 ? (
                <tr><td colSpan="6" className="p-8 text-center text-slate-400">No Delivery Challans issued.</td></tr>
              ) : (
                companyChallans.map(dc => (
                  <tr key={dc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="p-4 font-mono font-bold text-amber-600 dark:text-amber-400">{dc.id}</td>
                    <td className="p-4 font-mono font-bold text-slate-400">{dc.invoiceId}</td>
                    <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{dc.customerName}</td>
                    <td className="p-4">{dc.date}</td>
                    <td className="p-4 text-right font-semibold">{dc.items.reduce((acc, c) => acc + c.boxQty, 0)} Boxes</td>
                    <td className="p-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded text-[9px] font-bold bg-green-100 text-green-700">
                        {dc.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

      </div>

      {/* Manual Invoice Builder Modal */}
      {showInvoiceForm && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel dark:glass-panel-dark border p-6 rounded-3xl max-w-2xl w-full shadow-2xl space-y-4 text-xs max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b dark:border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-slate-850 dark:text-white flex items-center">
                <ClipboardPlus size={16} className="mr-1.5 text-blue-500" /> Create Manual GST Invoice
              </h2>
              <button 
                onClick={() => setShowInvoiceForm(false)} 
                className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800"
              >
                <X size={14} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveInvoice} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                
                {/* Billing Company Dropdown Selection */}
                <div className="col-span-2">
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Billing Company *</label>
                  <select
                    value={invoiceData.companyId}
                    onChange={(e) => setInvoiceData({ ...invoiceData, companyId: e.target.value })}
                    className="w-full border rounded-lg p-2.5 bg-white dark:bg-slate-900 font-bold text-blue-600 dark:text-blue-400"
                  >
                    {activeCompanies.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.gstin})</option>
                    ))}
                  </select>
                </div>

                {/* Customer name */}
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Customer / Company Name *</label>
                  <input 
                    type="text" 
                    value={invoiceData.customerName}
                    onChange={(e) => setInvoiceData({ ...invoiceData, customerName: e.target.value })}
                    required
                    placeholder="e.g. Apex Construction Ltd"
                    className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                  />
                </div>

                {/* GSTIN */}
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Customer GSTIN *</label>
                  <input 
                    type="text" 
                    value={invoiceData.customerGstin}
                    onChange={(e) => setInvoiceData({ ...invoiceData, customerGstin: e.target.value.toUpperCase() })}
                    required
                    placeholder="e.g. 27AAAAA1111A1Z1"
                    maxLength={15}
                    className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                  />
                </div>

                {/* Billing Address */}
                <div className="col-span-2">
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Billing & Delivery Address *</label>
                  <input 
                    type="text" 
                    value={invoiceData.billingAddress}
                    onChange={(e) => setInvoiceData({ ...invoiceData, billingAddress: e.target.value })}
                    required
                    placeholder="Plot 45, MIDC, Andheri East, Mumbai"
                    className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                  />
                </div>

                {/* State selector */}
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Billing State *</label>
                  <select
                    value={invoiceData.stateCode}
                    onChange={(e) => setInvoiceData({ ...invoiceData, stateCode: e.target.value })}
                    className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                  >
                    <option value="27">Maharashtra (Code 27 - CGST + SGST)</option>
                    <option value="24">Gujarat (Code 24 - IGST)</option>
                    <option value="09">Uttar Pradesh (Code 09 - IGST)</option>
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Invoice Date</label>
                  <input 
                    type="date" 
                    value={invoiceData.date}
                    onChange={(e) => setInvoiceData({ ...invoiceData, date: e.target.value })}
                    className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                  />
                </div>

              </div>

              {/* Items Block */}
              <div className="border-t dark:border-slate-800 pt-3 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-[11px] text-blue-600 dark:text-blue-400">Billable Products & Packing</h4>
                  <button 
                    type="button" 
                    onClick={addInvoiceItem}
                    className="text-[10px] text-blue-600 font-bold hover:underline"
                  >
                    + Add Product Item
                  </button>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {invoiceData.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <div className="flex-1">
                        <select
                          value={item.productId}
                          onChange={(e) => handleItemChange(idx, 'productId', e.target.value)}
                          className="w-full border rounded-lg p-1.5 bg-white dark:bg-slate-900"
                        >
                          {companyProducts.map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                          ))}
                          {companyProducts.length === 0 && (
                            <option value="">No products for this company</option>
                          )}
                        </select>
                      </div>

                      <div className="w-16">
                        <input 
                          type="number" 
                          placeholder="Box Qty"
                          value={item.boxQty}
                          onChange={(e) => handleItemChange(idx, 'boxQty', e.target.value)}
                          required
                          min="1"
                          className="w-full border rounded-lg p-1.5 bg-white dark:bg-slate-900 text-center font-bold"
                        />
                      </div>

                      <div className="w-20">
                        <input 
                          type="number" 
                          placeholder="Rate / Box"
                          value={item.rate}
                          onChange={(e) => handleItemChange(idx, 'rate', e.target.value)}
                          required
                          min="1"
                          className="w-full border rounded-lg p-1.5 bg-white dark:bg-slate-900 text-center font-mono font-bold"
                        />
                      </div>

                      {invoiceData.items.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => removeInvoiceItem(idx)}
                          className="text-red-500 p-1 hover:text-red-700 transition"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Freight Charges */}
              <div className="border-t dark:border-slate-800 pt-3 flex justify-between items-center text-xs">
                <div className="flex items-center space-x-2">
                  <span className="text-slate-400">Transportation / Freight Charges (₹):</span>
                  <input 
                    type="number" 
                    value={invoiceData.transport}
                    onChange={(e) => setInvoiceData({ ...invoiceData, transport: e.target.value })}
                    className="border rounded p-1 w-20 text-center bg-white dark:bg-slate-900 font-bold"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end space-x-2 border-t dark:border-slate-800 pt-3">
                <button 
                  type="button" 
                  onClick={() => setShowInvoiceForm(false)}
                  className="px-4 py-2 border rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition shadow-lg shadow-blue-500/10"
                >
                  Deduct Stock & Issue Invoice
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Sales;
