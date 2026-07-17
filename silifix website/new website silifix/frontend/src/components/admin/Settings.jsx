import React, { useState } from 'react';
import { 
  getDb, 
  resetDb, 
  addCompany, 
  editCompany, 
  deleteCompany, 
  toggleCompanyStatus, 
  setDefaultCompany 
} from '../../services/mockDb';
import { 
  Database, 
  RefreshCw, 
  FileDown, 
  ShieldAlert, 
  History, 
  Building2, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Globe, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard 
} from 'lucide-react';

function Settings({ dbVer, triggerDbRefresh, userRole }) {
  const db = getDb();
  const [activeTab, setActiveTab] = useState('utilities'); // 'utilities' or 'companies'
  
  // Search and Filter state for companies
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal states
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [editingCompanyId, setEditingCompanyId] = useState(null);
  
  // Multi-tab form state inside the company modal
  const [formTab, setFormTab] = useState('general'); // 'general', 'address', 'taxBank', 'invoicePrint', 'brandingFooter'
  const [companyForm, setCompanyForm] = useState({
    name: '',
    legalName: '',
    businessType: '',
    ownerName: '',
    contactPerson: '',
    mobile: '',
    altMobile: '',
    email: '',
    website: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    district: '',
    state: 'Maharashtra',
    country: 'India',
    pinCode: '',
    gstin: '',
    pan: '',
    cin: '',
    msme: '',
    iec: '',
    bankName: '',
    bankHolder: '',
    bankAccount: '',
    bankIfsc: '',
    bankBranch: '',
    bankSwift: '',
    upiId: '',
    logo: '',
    invoicePrefix: '',
    challanPrefix: '',
    quotationPrefix: '',
    purchasePrefix: '',
    startNo: 1,
    showLogo: true,
    showBank: true,
    showQr: true,
    showSignature: true,
    showSeal: true,
    showTerms: true,
    showDeclaration: true,
    terms: '',
    declaration: '',
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: ''
  });

  const handleResetDb = () => {
    if (window.confirm('WARNING: This will reset all leads, products, stock counts, and invoice records back to default demo state. Continue?')) {
      resetDb();
      triggerDbRefresh();
      alert('Database seed data restored successfully.');
    }
  };

  const handleDownloadBackup = () => {
    const data = {};
    const keys = ['companies', 'products', 'leads', 'customers', 'suppliers', 'quotations', 'challans', 'invoices', 'payments', 'expenses', 'auditLogs'];
    keys.forEach(k => {
      data[k] = JSON.parse(localStorage.getItem(`silifix_${k}`));
    });

    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `silifix_erp_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    // Log the action
    const currentLogs = JSON.parse(localStorage.getItem('silifix_auditLogs')) || [];
    currentLogs.unshift({
      timestamp: new Date().toISOString(),
      user: userRole,
      action: 'Daily Backup Exported',
      details: 'JSON database dump downloaded locally.'
    });
    localStorage.setItem('silifix_auditLogs', JSON.stringify(currentLogs));
    
    triggerDbRefresh();
    alert('System backup generated and downloaded successfully!');
  };

  // Company management CRUD logic
  const handleOpenAdd = () => {
    setEditingCompanyId(null);
    setFormTab('general');
    setCompanyForm({
      name: '',
      legalName: '',
      businessType: 'Manufacturing & Distribution',
      ownerName: '',
      contactPerson: '',
      mobile: '',
      altMobile: '',
      email: '',
      website: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      district: '',
      state: 'Maharashtra',
      country: 'India',
      pinCode: '',
      gstin: '',
      pan: '',
      cin: '',
      msme: '',
      iec: '',
      bankName: '',
      bankHolder: '',
      bankAccount: '',
      bankIfsc: '',
      bankBranch: '',
      bankSwift: '',
      upiId: '',
      logo: '',
      invoicePrefix: '',
      challanPrefix: '',
      quotationPrefix: '',
      purchasePrefix: '',
      startNo: 1,
      showLogo: true,
      showBank: true,
      showQr: true,
      showSignature: true,
      showSeal: true,
      showTerms: true,
      showDeclaration: true,
      terms: 'Goods once sold will not be taken back.',
      declaration: 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.',
      facebook: '',
      instagram: '',
      linkedin: '',
      youtube: ''
    });
    setShowCompanyModal(true);
  };

  const handleOpenEdit = (company) => {
    setEditingCompanyId(company.id);
    setFormTab('general');
    setCompanyForm({ ...company });
    setShowCompanyModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCompanyForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!companyForm.name) {
      alert('Company Name is required.');
      return;
    }

    if (editingCompanyId) {
      editCompany(editingCompanyId, companyForm);
      alert('Company updated successfully.');
    } else {
      addCompany(companyForm);
      alert('Company added successfully.');
    }

    setShowCompanyModal(false);
    triggerDbRefresh();
  };

  const handleToggleStatus = (id) => {
    toggleCompanyStatus(id);
    triggerDbRefresh();
  };

  const handleSetDefault = (id) => {
    setDefaultCompany(id);
    triggerDbRefresh();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this company? All associated settings will be deleted.')) {
      deleteCompany(id);
      triggerDbRefresh();
    }
  };

  const isAdmin = userRole === 'Admin';

  const filteredCompanies = db.companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.legalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.gstin.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'Active') return matchesSearch && c.isActive;
    if (statusFilter === 'Inactive') return matchesSearch && !c.isActive;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">ERP System Settings</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Configure corporate permissions, manage companies, backup database schemas, and inspect security audit logs.</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex space-x-2 border-b dark:border-slate-800 pb-px no-print">
        <button
          onClick={() => setActiveTab('utilities')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
            activeTab === 'utilities' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-450 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Database & System Logs
        </button>
        {isAdmin && (
          <button
            onClick={() => setActiveTab('companies')}
            className={`px-4 py-2 text-xs font-bold border-b-2 transition ${
              activeTab === 'companies' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-slate-450 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Company Management
          </button>
        )}
      </div>

      {/* UTILITIES & AUDIT LOGS TAB */}
      {activeTab === 'utilities' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Actions panel */}
          <div className="glass-panel dark:glass-panel-dark p-6 rounded-2xl border lg:col-span-1 space-y-6 text-xs text-left">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center">
              <Database size={16} className="mr-1.5 text-blue-500" /> Database Utilities
            </h3>
            
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Ensure administrative safety. Maintain daily backups before generating monthly tax summaries.</p>

            <div className="space-y-3 pt-2">
              {/* Backup */}
              <button
                onClick={handleDownloadBackup}
                className="w-full flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition"
              >
                <FileDown size={14} className="mr-2 text-blue-500" /> Download System Backup
              </button>

              {/* Reset */}
              {isAdmin && (
                <button
                  onClick={handleResetDb}
                  className="w-full flex items-center justify-center px-4 py-2.5 rounded-xl border border-red-500/20 font-bold bg-red-500/5 text-red-650 hover:bg-red-500/10 transition"
                >
                  <RefreshCw size={14} className="mr-2" /> Reset to Demo Defaults
                </button>
              )}
            </div>

            <div className="pt-4 border-t dark:border-slate-800 flex items-center space-x-2 text-[10px] text-slate-400">
              <ShieldAlert size={12} className="text-amber-500" />
              <span>Database type: LocalStorage Simulated Relational.</span>
            </div>
          </div>

          {/* Audit Log table */}
          <div className="glass-panel dark:glass-panel-dark p-6 rounded-2xl border lg:col-span-2 space-y-4 text-xs text-left">
            <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center">
              <History size={16} className="mr-1.5 text-blue-500" /> Security Audit Log (Full System)
            </h3>

            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {db.auditLogs.map((log, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border dark:border-slate-800 text-[11px] flex justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-extrabold text-[9px] uppercase px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                        {log.user}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {log.action}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400">{log.details}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap self-start">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COMPANY MANAGEMENT TAB */}
      {activeTab === 'companies' && isAdmin && (
        <div className="space-y-6">
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <input 
                type="text" 
                placeholder="Search by name, legal name, or GSTIN..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl glass-input dark:glass-input-dark focus:outline-none text-xs text-slate-800 dark:text-slate-100"
              />
              <Search className="absolute left-3.5 top-3 text-slate-400" size={14} />
            </div>

            {/* Filter and Add */}
            <div className="flex gap-2 w-full sm:w-auto justify-end">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs rounded-xl border bg-white dark:bg-slate-900 px-3 py-2 outline-none text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active Only</option>
                <option value="Inactive">Inactive Only</option>
              </select>

              <button
                onClick={handleOpenAdd}
                className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow transition"
              >
                <Plus size={14} className="mr-1.5" /> Add Company
              </button>
            </div>
          </div>

          {/* Companies Grid List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCompanies.map(company => (
              <div 
                key={company.id}
                className={`glass-card dark:glass-card-dark p-6 rounded-2xl border text-left flex flex-col justify-between space-y-4 ${
                  company.isDefault ? 'border-blue-500/40 shadow-blue-500/5' : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {/* Logo and name header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                      {company.logo || company.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        {company.name}
                        {company.isDefault && (
                          <span className="text-[9px] px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold uppercase tracking-wider">Default</span>
                        )}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-medium">{company.legalName}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1.5">
                    <button 
                      onClick={() => handleOpenEdit(company)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-350 transition"
                      title="Edit Company Details"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button 
                      onClick={() => handleDelete(company.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-650 transition"
                      title="Delete Company"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-600 dark:text-slate-350 border-t border-b dark:border-slate-800 py-3">
                  <div className="space-y-1">
                    <p className="flex items-center"><Phone size={10} className="mr-1 text-slate-400" /> {company.mobile}</p>
                    <p className="flex items-center"><Mail size={10} className="mr-1 text-slate-400" /> {company.email}</p>
                    <p className="flex items-center"><Globe size={10} className="mr-1 text-slate-400" /> {company.website || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p><strong>GSTIN:</strong> <span className="font-mono">{company.gstin}</span></p>
                    <p><strong>PAN:</strong> <span className="font-mono">{company.pan}</span></p>
                    <p className="flex items-center"><MapPin size={10} className="mr-0.5 text-slate-400" /> {company.city}, {company.state}</p>
                  </div>
                </div>

                {/* Operations Actions */}
                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => handleToggleStatus(company.id)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition ${
                      company.isActive 
                        ? 'bg-green-500/10 text-green-700 border-green-500/20 hover:bg-green-500/20' 
                        : 'bg-slate-500/10 text-slate-500 border-slate-500/20 hover:bg-slate-500/20'
                    }`}
                  >
                    {company.isActive ? 'Active' : 'Inactive'}
                  </button>

                  {!company.isDefault && (
                    <button
                      onClick={() => handleSetDefault(company.id)}
                      className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Set as Default
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* COMPREHENSIVE ADD/EDIT COMPANY MODAL */}
      {showCompanyModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel dark:glass-panel-dark border p-6 rounded-3xl max-w-4xl w-full shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-xs text-left">
            {/* Header */}
            <div className="flex justify-between items-center border-b dark:border-slate-800 pb-3">
              <h2 className="text-base font-bold text-slate-850 dark:text-white flex items-center">
                <Building2 size={18} className="mr-2 text-blue-500" />
                {editingCompanyId ? 'Edit Company Configuration' : 'Register New Company Entity'}
              </h2>
              <button 
                onClick={() => setShowCompanyModal(false)}
                className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Internal Tabs */}
            <div className="flex space-x-1.5 border-b dark:border-slate-800 py-2.5 overflow-x-auto">
              {[
                { id: 'general', name: '1. General Info' },
                { id: 'address', name: '2. Address Details' },
                { id: 'taxBank', name: '3. Taxes & Banking' },
                { id: 'invoicePrint', name: '4. Invoice & Printing' },
                { id: 'brandingFooter', name: '5. Branding & Footer' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFormTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap transition ${
                    formTab === tab.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Form body */}
            <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
              
              {/* Tab 1: General Info */}
              {formTab === 'general' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Company Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={companyForm.name} 
                      onChange={handleFormChange} 
                      required 
                      placeholder="e.g. Silifix Chemicals Pvt Ltd"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Business Type</label>
                    <input 
                      type="text" 
                      name="businessType" 
                      value={companyForm.businessType} 
                      onChange={handleFormChange} 
                      placeholder="e.g. Manufacturing"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Legal Company Name</label>
                    <input 
                      type="text" 
                      name="legalName" 
                      value={companyForm.legalName} 
                      onChange={handleFormChange} 
                      placeholder="Full Registered Name"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Owner Name</label>
                    <input 
                      type="text" 
                      name="ownerName" 
                      value={companyForm.ownerName} 
                      onChange={handleFormChange} 
                      placeholder="Proprietor / Director"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Contact Person</label>
                    <input 
                      type="text" 
                      name="contactPerson" 
                      value={companyForm.contactPerson} 
                      onChange={handleFormChange} 
                      placeholder="Admin coordinator"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Mobile Number</label>
                    <input 
                      type="text" 
                      name="mobile" 
                      value={companyForm.mobile} 
                      onChange={handleFormChange} 
                      placeholder="Primary mobile"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Alternate Mobile</label>
                    <input 
                      type="text" 
                      name="altMobile" 
                      value={companyForm.altMobile} 
                      onChange={handleFormChange} 
                      placeholder="Backup contact"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={companyForm.email} 
                      onChange={handleFormChange} 
                      placeholder="corporate@company.com"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Website</label>
                    <input 
                      type="text" 
                      name="website" 
                      value={companyForm.website} 
                      onChange={handleFormChange} 
                      placeholder="www.company.com"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              )}

              {/* Tab 2: Address Details */}
              {formTab === 'address' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Address Line 1</label>
                    <input 
                      type="text" 
                      name="addressLine1" 
                      value={companyForm.addressLine1} 
                      onChange={handleFormChange} 
                      placeholder="Office No, Building name"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Address Line 2</label>
                    <input 
                      type="text" 
                      name="addressLine2" 
                      value={companyForm.addressLine2} 
                      onChange={handleFormChange} 
                      placeholder="Street, Industrial Area, Landmark"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">City</label>
                    <input 
                      type="text" 
                      name="city" 
                      value={companyForm.city} 
                      onChange={handleFormChange} 
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">District</label>
                    <input 
                      type="text" 
                      name="district" 
                      value={companyForm.district} 
                      onChange={handleFormChange} 
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">State</label>
                    <input 
                      type="text" 
                      name="state" 
                      value={companyForm.state} 
                      onChange={handleFormChange} 
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">PIN Code</label>
                      <input 
                        type="text" 
                        name="pinCode" 
                        value={companyForm.pinCode} 
                        onChange={handleFormChange} 
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Country</label>
                      <input 
                        type="text" 
                        name="country" 
                        value={companyForm.country} 
                        onChange={handleFormChange} 
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Taxes & Banking */}
              {formTab === 'taxBank' && (
                <div className="space-y-4">
                  {/* Taxes Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">GST Number</label>
                      <input 
                        type="text" 
                        name="gstin" 
                        value={companyForm.gstin} 
                        onChange={handleFormChange} 
                        placeholder="15-digit GSTIN"
                        maxLength={15}
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">PAN Number</label>
                      <input 
                        type="text" 
                        name="pan" 
                        value={companyForm.pan} 
                        onChange={handleFormChange} 
                        placeholder="10-digit PAN"
                        maxLength={10}
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">CIN Number</label>
                      <input 
                        type="text" 
                        name="cin" 
                        value={companyForm.cin} 
                        onChange={handleFormChange} 
                        placeholder="Company Corp ID"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">MSME Number</label>
                      <input 
                        type="text" 
                        name="msme" 
                        value={companyForm.msme} 
                        onChange={handleFormChange} 
                        placeholder="Udyam Registration"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">IEC Number</label>
                      <input 
                        type="text" 
                        name="iec" 
                        value={companyForm.iec} 
                        onChange={handleFormChange} 
                        placeholder="Import Export Code"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                  </div>

                  {/* Banking Section */}
                  <div className="border-t dark:border-slate-800 pt-4 space-y-3">
                    <h4 className="font-bold text-xs text-blue-600 dark:text-blue-400 flex items-center">
                      <CreditCard size={14} className="mr-1.5" /> Corporate Bank Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Bank Name</label>
                        <input 
                          type="text" 
                          name="bankName" 
                          value={companyForm.bankName} 
                          onChange={handleFormChange} 
                          placeholder="e.g. State Bank of India"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Account Holder Name</label>
                        <input 
                          type="text" 
                          name="bankHolder" 
                          value={companyForm.bankHolder} 
                          onChange={handleFormChange} 
                          placeholder="Beneficiary Name"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Account Number</label>
                        <input 
                          type="text" 
                          name="bankAccount" 
                          value={companyForm.bankAccount} 
                          onChange={handleFormChange} 
                          placeholder="Savings/Current A/c"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">IFSC Code</label>
                        <input 
                          type="text" 
                          name="bankIfsc" 
                          value={companyForm.bankIfsc} 
                          onChange={handleFormChange} 
                          placeholder="IFSC Code"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Branch</label>
                        <input 
                          type="text" 
                          name="bankBranch" 
                          value={companyForm.bankBranch} 
                          onChange={handleFormChange} 
                          placeholder="Branch City"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">SWIFT Code (Optional)</label>
                        <input 
                          type="text" 
                          name="bankSwift" 
                          value={companyForm.bankSwift} 
                          onChange={handleFormChange} 
                          placeholder="SWIFT BIC"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">UPI ID / QR Code Upload Placeholder</label>
                        <input 
                          type="text" 
                          name="upiId" 
                          value={companyForm.upiId} 
                          onChange={handleFormChange} 
                          placeholder="e.g. company@upi"
                          className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Invoice & Printing Settings */}
              {formTab === 'invoicePrint' && (
                <div className="space-y-4">
                  {/* Prefixes */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Invoice Prefix</label>
                      <input 
                        type="text" 
                        name="invoicePrefix" 
                        value={companyForm.invoicePrefix} 
                        onChange={handleFormChange} 
                        placeholder="e.g. SIL/2026/"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Challan Prefix</label>
                      <input 
                        type="text" 
                        name="challanPrefix" 
                        value={companyForm.challanPrefix} 
                        onChange={handleFormChange} 
                        placeholder="e.g. DC-SIL/"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Quotation Prefix</label>
                      <input 
                        type="text" 
                        name="quotationPrefix" 
                        value={companyForm.quotationPrefix} 
                        onChange={handleFormChange} 
                        placeholder="e.g. QTN-SIL/"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Purchase Prefix</label>
                      <input 
                        type="text" 
                        name="purchasePrefix" 
                        value={companyForm.purchasePrefix} 
                        onChange={handleFormChange} 
                        placeholder="e.g. PO-SIL/"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Starting Serial Number</label>
                      <input 
                        type="number" 
                        name="startNo" 
                        value={companyForm.startNo} 
                        onChange={handleFormChange} 
                        min="1"
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>

                  {/* Printing Checkboxes */}
                  <div className="border-t dark:border-slate-800 pt-4 space-y-3 text-left">
                    <h4 className="font-bold text-xs text-blue-600 dark:text-blue-400">PDF Print Display Configuration</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showLogo" checked={companyForm.showLogo} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Corporate Logo</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showBank" checked={companyForm.showBank} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Bank Particulars</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showQr" checked={companyForm.showQr} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show UPI QR Code</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showSignature" checked={companyForm.showSignature} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Auth Signatory</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showSeal" checked={companyForm.showSeal} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Company Seal</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showTerms" checked={companyForm.showTerms} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Terms & Conditions</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                        <input type="checkbox" name="showDeclaration" checked={companyForm.showDeclaration} onChange={handleFormChange} className="rounded text-blue-600 focus:ring-blue-500" />
                        <span>Show Legal Declaration</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 5: Branding, Footer & Social */}
              {formTab === 'brandingFooter' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Branding Monogram Character</label>
                      <input 
                        type="text" 
                        name="logo" 
                        value={companyForm.logo} 
                        onChange={handleFormChange} 
                        placeholder="Single capital letter, e.g. S"
                        maxLength={2}
                        className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 font-extrabold text-center text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase font-bold">Custom Terms & Conditions</label>
                    <textarea 
                      name="terms" 
                      value={companyForm.terms} 
                      onChange={handleFormChange} 
                      rows="2"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase font-bold">Standard Declaration Details</label>
                    <textarea 
                      name="declaration" 
                      value={companyForm.declaration} 
                      onChange={handleFormChange} 
                      rows="2"
                      className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900 text-xs"
                    />
                  </div>

                  {/* Social Links */}
                  <div className="border-t dark:border-slate-800 pt-4 space-y-3">
                    <h4 className="font-bold text-xs text-blue-600 dark:text-blue-400">Social Media Integrations</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 uppercase">Facebook Link</label>
                        <input type="text" name="facebook" value={companyForm.facebook} onChange={handleFormChange} placeholder="facebook.com/username" className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900" />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 uppercase">Instagram Link</label>
                        <input type="text" name="instagram" value={companyForm.instagram} onChange={handleFormChange} placeholder="instagram.com/username" className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900" />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 uppercase">LinkedIn Profile</label>
                        <input type="text" name="linkedin" value={companyForm.linkedin} onChange={handleFormChange} placeholder="linkedin.com/company/..." className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900" />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1 uppercase">YouTube Channel</label>
                        <input type="text" name="youtube" value={companyForm.youtube} onChange={handleFormChange} placeholder="youtube.com/c/..." className="w-full border rounded-lg p-2 bg-white dark:bg-slate-900" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end space-x-2 border-t dark:border-slate-800 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowCompanyModal(false)}
                  className="px-5 py-2 border rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition shadow-lg shadow-blue-500/10"
                >
                  {editingCompanyId ? 'Save Configuration Changes' : 'Confirm & Initialize Company'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Settings;
