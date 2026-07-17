import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { addLead, getDb } from '../../services/mockDb';
import { Mail, Phone, User, Building, MapPin, Layers, Send, CheckCircle2 } from 'lucide-react';

function Quote({ onInquirySubmit, triggerDbRefresh }) {
  const [searchParams] = useSearchParams();
  const { products } = getDb();
  
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
    productInterested: '',
    qtyRequested: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const productParam = searchParams.get('product');
    if (productParam) {
      setFormData(prev => ({ ...prev, productInterested: productParam }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.productInterested || !formData.qtyRequested) {
      alert('Please fill out all required fields (*).');
      return;
    }
    
    setLoading(true);
    
    // Add prefix to note showing Direct Quote Request
    const submissionData = {
      ...formData,
      notes: `[DIRECT QUOTATION REQUEST] Qty: ${formData.qtyRequested} Boxes. Notes: ${formData.notes}`
    };

    setTimeout(() => {
      const newLead = addLead(submissionData);
      setLoading(false);
      setSubmitted(true);
      
      if (onInquirySubmit) {
        onInquirySubmit(newLead);
      }
      
      if (triggerDbRefresh) {
        triggerDbRefresh();
      }
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">Request Commercial Quotation</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Submit estimated boxes needed for your project. We calculate HSN codes, freight costs, and bulk GST margins to issue a formal quotation.</p>
      </div>

      {submitted ? (
        <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border text-center max-w-xl mx-auto py-12 animate-fadeIn">
          <CheckCircle2 size={56} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Quote Request Logged!</h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
            Thank you! Your quotation request has been sent to our corporate billing desk. You will receive a PDF quotation via WhatsApp and email within 1 hour.
          </p>
          <button 
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                contactPerson: '',
                email: '',
                phone: '',
                location: '',
                productInterested: '',
                qtyRequested: '',
                notes: ''
              });
            }}
            className="px-6 py-2.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card dark:glass-card-dark p-8 rounded-2xl border space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Company / Business Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Business / Company Name *</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Royal Builders & Developers" 
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <Building className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

            {/* Contact Person Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Contact Person Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="e.g. Anil Mehta" 
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <User className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Email Address *</label>
              <div className="relative">
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="mehta@royalbuilders.in" 
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">WhatsApp / Contact No. *</label>
              <div className="relative">
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9345678901" 
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <Phone className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

            {/* Location (City / State) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Site Delivery Location *</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Pune, MH" 
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <MapPin className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

            {/* Quantity Required */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Quantity Required (Boxes) *</label>
              <div className="relative">
                <input 
                  type="number" 
                  name="qtyRequested"
                  value={formData.qtyRequested}
                  onChange={handleChange}
                  placeholder="e.g. 20" 
                  required
                  min="1"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
                />
                <Layers className="absolute left-3 top-3 text-slate-400" size={16} />
              </div>
            </div>

          </div>

          {/* Product selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Select Sealant SKU *</label>
            <select
              name="productInterested"
              value={formData.productInterested}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-800 dark:text-slate-200 border-r-8 border-transparent"
            >
              <option value="">-- Choose Product SKU --</option>
              {products.map(p => (
                <option key={p.id} value={p.name}>{p.name} ({p.sku})</option>
              ))}
            </select>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">Project Delivery Remarks</label>
            <textarea 
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="e.g., Require delivery at site warehouse, customized box packaging, or specific tax billing profile."
              className="w-full p-4 rounded-xl glass-input dark:glass-input-dark outline-none text-sm text-slate-805 dark:text-slate-100"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Registering Request...' : <><Send size={16} className="mr-2" /> Request Commercial Quote</>}
          </button>

        </form>
      )}

    </div>
  );
}

export default Quote;
