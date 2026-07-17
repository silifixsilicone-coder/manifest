import React, { useState } from 'react';
import { getDb, updateLeadStatus, convertLeadToQuotation } from '../../services/mockDb';
import { 
  Plus, 
  MapPin, 
  Phone, 
  Mail, 
  FileText, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  DollarSign, 
  MoreVertical,
  Layers
} from 'lucide-react';

function Leads({ dbVer, triggerDbRefresh, userRole, activeCompanyId }) {
  const db = getDb();
  const [selectedLead, setSelectedLead] = useState(null);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteItems, setQuoteItems] = useState([
    { productId: '', boxQty: '10', rate: '1560' }
  ]);
  const [transportCost, setTransportCost] = useState('1000');

  // Set default product when form opens
  React.useEffect(() => {
    const companyProducts = db.products.filter(p => p.companyId === activeCompanyId);
    if (companyProducts.length > 0) {
      setQuoteItems([{ productId: companyProducts[0].id, boxQty: '10', rate: '1560' }]);
    }
  }, [activeCompanyId, showQuoteForm]);

  const columns = [
    { title: 'New', status: 'New', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
    { title: 'Contacted', status: 'Contacted', color: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
    { title: 'Follow-up', status: 'Follow-up', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
    { title: 'Quotation Sent', status: 'Quotation Sent', color: 'bg-pink-500/10 text-pink-600 border-pink-500/20' },
    { title: 'Won', status: 'Won', color: 'bg-green-500/10 text-green-600 border-green-500/20' },
    { title: 'Lost', status: 'Lost', color: 'bg-red-500/10 text-red-600 border-red-500/20' }
  ];

  const handleStatusChange = (leadId, newStatus) => {
    updateLeadStatus(leadId, newStatus);
    triggerDbRefresh();
    // Keep modal state updated
    if (selectedLead && selectedLead.id === leadId) {
      const updated = getDb().leads.find(l => l.id === leadId);
      setSelectedLead(updated);
    }
  };

  const handleConvertQuoteSubmit = (e) => {
    e.preventDefault();
    if (!selectedLead) return;

    const formattedItems = quoteItems.map(item => ({
      productId: item.productId,
      boxQty: Number(item.boxQty),
      rate: Number(item.rate)
    }));

    convertLeadToQuotation(selectedLead.id, formattedItems);
    triggerDbRefresh();
    
    // Close forms
    setShowQuoteForm(false);
    setSelectedLead(null);
    alert(`Quotation successfully created and sent to ${selectedLead.name}! Lead status updated to "Quotation Sent".`);
  };

  const addQuoteItemField = () => {
    setQuoteItems([...quoteItems, { productId: '1', boxQty: '1', rate: '1500' }]);
  };

  const removeQuoteItemField = (index) => {
    const updated = quoteItems.filter((_, i) => i !== index);
    setQuoteItems(updated);
  };

  const handleItemChange = (index, field, value) => {
    const updated = [...quoteItems];
    updated[index][field] = value;
    
    // Auto-populate default rates if product changes
    if (field === 'productId') {
      const prod = db.products.find(p => p.id === value);
      if (prod) {
        updated[index]['rate'] = prod.id === '1' ? '1560' : '1500';
      }
    }
    
    setQuoteItems(updated);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Lead Management (CRM)</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Track structural projects, dealers pipeline, and convert interested inquiries directly into Quotations.</p>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-start overflow-x-auto pb-4">
        {columns.map(col => {
          const colLeads = db.leads.filter(l => l.status === col.status && l.companyId === activeCompanyId);
          return (
            <div key={col.status} className="glass-panel dark:glass-panel-dark p-3 rounded-2xl border flex flex-col min-w-[200px]">
              
              {/* Header */}
              <div className={`flex justify-between items-center py-1.5 px-3 rounded-xl border ${col.color} text-xs font-bold mb-3`}>
                <span>{col.title}</span>
                <span>{colLeads.length}</span>
              </div>

              {/* Cards List */}
              <div className="space-y-3 min-h-[300px]">
                {colLeads.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-[10px]">No leads</div>
                ) : (
                  colLeads.map(lead => (
                    <div 
                      key={lead.id} 
                      onClick={() => setSelectedLead(lead)}
                      className="p-3 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl shadow-sm hover:border-blue-500 dark:hover:border-blue-500 transition cursor-pointer text-left space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-mono font-bold text-slate-400">{lead.id}</span>
                        <span className="text-[9px] text-slate-400">{lead.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{lead.name}</h4>
                      <p className="text-[10px] text-slate-500 truncate">{lead.productInterested}</p>
                      
                      <div className="flex justify-between items-center pt-1 border-t dark:border-slate-800 text-[9px] text-slate-400">
                        <span className="flex items-center"><MapPin size={10} className="mr-0.5" /> {lead.location.split(',')[0]}</span>
                        <span className="font-bold text-slate-650 dark:text-slate-350">{lead.qtyRequested} Boxes</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Details & Action Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel dark:glass-panel-dark border p-6 rounded-2xl max-w-2xl w-full shadow-2xl space-y-6">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">{selectedLead.id}</span>
                <h2 className="text-xl font-bold mt-1 text-slate-800 dark:text-slate-100">{selectedLead.name}</h2>
              </div>
              <button 
                onClick={() => { setSelectedLead(null); setShowQuoteForm(false); }} 
                className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-850"
              >
                Cancel
              </button>
            </div>

            {/* Layout content split */}
            {!showQuoteForm ? (
              <div className="space-y-4">
                
                {/* Details grid */}
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400 font-semibold">Contact Person</p>
                    <p className="font-bold mt-0.5">{selectedLead.contactPerson || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold">Delivery Location</p>
                    <p className="font-bold mt-0.5">{selectedLead.location || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold">Product Requested</p>
                    <p className="font-bold mt-0.5 text-blue-600 dark:text-blue-400">{selectedLead.productInterested}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold">Quantity Requested</p>
                    <p className="font-bold mt-0.5">{selectedLead.qtyRequested} Boxes</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold">Phone / WhatsApp</p>
                    <p className="font-mono mt-0.5">{selectedLead.phone}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold">Email Address</p>
                    <p className="font-mono mt-0.5">{selectedLead.email}</p>
                  </div>
                </div>

                {/* Notes */}
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border text-xs">
                  <p className="text-slate-400 font-semibold mb-1">Inquiry Description / Notes</p>
                  <p className="text-slate-700 dark:text-slate-350 italic">{selectedLead.notes || 'No description provided.'}</p>
                </div>

                {/* Status Switcher & Convert */}
                <div className="flex justify-between items-center border-t dark:border-slate-800 pt-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500">Pipeline Status:</span>
                    <select
                      value={selectedLead.status}
                      onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                      className="text-xs font-bold rounded border p-1 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-350 dark:border-slate-750"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Quotation Sent">Quotation Sent</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  
                  {/* Convert button */}
                  {selectedLead.status !== 'Won' && selectedLead.status !== 'Lost' && (
                    <button 
                      onClick={() => setShowQuoteForm(true)}
                      className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow"
                    >
                      <FileText size={14} className="mr-1.5" /> Convert to Quotation
                    </button>
                  )}
                </div>

              </div>
            ) : (
              // Convert to Quotation Form
              <form onSubmit={handleConvertQuoteSubmit} className="space-y-4 text-xs">
                <h3 className="font-bold text-sm text-blue-600 dark:text-blue-400">Generate Quotation Details</h3>
                
                {/* Item mappings */}
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {quoteItems.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <div className="flex-1">
                        <label className="block text-[10px] text-slate-400 mb-1">Select Product SKU</label>
                        <select
                          value={item.productId}
                          onChange={(e) => handleItemChange(idx, 'productId', e.target.value)}
                          className="w-full border rounded p-1.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                        >
                          {db.products.filter(p => p.companyId === activeCompanyId).map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                          ))}
                        </select>
                      </div>

                      <div className="w-20">
                        <label className="block text-[10px] text-slate-400 mb-1">Box Qty</label>
                        <input 
                          type="number" 
                          value={item.boxQty}
                          onChange={(e) => handleItemChange(idx, 'boxQty', e.target.value)}
                          required
                          min="1"
                          className="w-full border rounded p-1.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                        />
                      </div>

                      <div className="w-24">
                        <label className="block text-[10px] text-slate-400 mb-1">Rate / Box (₹)</label>
                        <input 
                          type="number" 
                          value={item.rate}
                          onChange={(e) => handleItemChange(idx, 'rate', e.target.value)}
                          required
                          min="1"
                          className="w-full border rounded p-1.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                        />
                      </div>

                      {quoteItems.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => removeQuoteItemField(idx)}
                          className="text-red-500 font-bold text-sm mt-5 hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center text-xs">
                  <button 
                    type="button" 
                    onClick={addQuoteItemField}
                    className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                  >
                    + Add Another Item
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400">Freight/Transport:</span>
                    <input 
                      type="number" 
                      value={transportCost} 
                      onChange={(e) => setTransportCost(e.target.value)} 
                      className="border rounded p-1 w-20 text-center bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 border-t dark:border-slate-800 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setShowQuoteForm(false)} 
                    className="px-4 py-2 border rounded text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900"
                  >
                    Back to Details
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded font-bold"
                  >
                    Confirm & Save Quote
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default Leads;
