// Mock Database Service for Silifix CRM + ERP
// Emulates a relational database using localStorage for multi-company interactive preview.

const DEFAULT_COMPANIES = [
  {
    id: '1',
    name: 'Silifix Chemicals India Pvt. Ltd.',
    legalName: 'Silifix Chemicals India Private Limited',
    businessType: 'Manufacturing & Distribution',
    ownerName: 'Pramod Patel',
    contactPerson: 'Mr. Rajesh Verma',
    mobile: '9876543210',
    altMobile: '9876543211',
    email: 'sales@silifixsilicone.com',
    website: 'www.silifixsilicone.com',
    addressLine1: 'Plot No. 89/B, MIDC Industrial Area, Phase II',
    addressLine2: 'Andheri East',
    city: 'Mumbai',
    district: 'Mumbai Suburbs',
    state: 'Maharashtra',
    country: 'India',
    pinCode: '400059',
    gstin: '27AABCS9911D1Z5',
    pan: 'AABCS9911D',
    cin: 'U24299MH2011PTC221190',
    msme: 'UDYAM-MH-19-0018273',
    iec: '0311009822',
    bankName: 'State Bank of India',
    bankHolder: 'Silifix Chemicals India Pvt. Ltd.',
    bankAccount: '399882271822',
    bankIfsc: 'SBIN0001822',
    bankBranch: 'Andheri East, Mumbai',
    bankSwift: 'SBININBB182',
    upiId: 'silifix@sbi',
    logo: 'S',
    isActive: true,
    isDefault: true,
    invoicePrefix: 'SIL/2026/',
    challanPrefix: 'DC-SIL/2026/',
    quotationPrefix: 'QTN-SIL/2026/',
    purchasePrefix: 'PO-SIL/2026/',
    creditPrefix: 'CN-SIL/2026/',
    debitPrefix: 'DN-SIL/2026/',
    startNo: 1,
    showLogo: true,
    showBank: true,
    showQr: true,
    showSignature: true,
    showSeal: true,
    showTerms: true,
    showDeclaration: true,
    terms: 'Goods once sold will not be taken back. Subject to Mumbai Jurisdiction.',
    declaration: 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.',
    facebook: 'facebook.com/silifix',
    instagram: 'instagram.com/silifix',
    linkedin: 'linkedin.com/company/silifix',
    youtube: 'youtube.com/silifix'
  },
  {
    id: '2',
    name: 'Krishna Enterprises',
    legalName: 'Krishna Enterprises Sealants & Adhesives',
    businessType: 'Wholesale Distribution',
    ownerName: 'Krishna Patel',
    contactPerson: 'Krishna Patel',
    mobile: '9123456789',
    altMobile: '9123456780',
    email: 'info@krishnaenterprises.com',
    website: 'www.krishnaenterprises.com',
    addressLine1: '402, GIDC Chemical Zone, Odhav',
    addressLine2: 'Odhav Road',
    city: 'Ahmedabad',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    pinCode: '382415',
    gstin: '24AABCS8822D1Z6',
    pan: 'AABCS8822D',
    cin: 'U24299GJ2015PTC221290',
    msme: 'UDYAM-GJ-01-0028374',
    iec: '0315009823',
    bankName: 'HDFC Bank',
    bankHolder: 'Krishna Enterprises',
    bankAccount: '501002293812',
    bankIfsc: 'HDFC0001221',
    bankBranch: 'Odhav, Ahmedabad',
    bankSwift: 'HDFCINBB122',
    upiId: 'krishna@hdfc',
    logo: 'K',
    isActive: true,
    isDefault: false,
    invoicePrefix: 'KE/2026/',
    challanPrefix: 'DC-KE/2026/',
    quotationPrefix: 'QTN-KE/2026/',
    purchasePrefix: 'PO-KE/2026/',
    creditPrefix: 'CN-KE/2026/',
    debitPrefix: 'DN-KE/2026/',
    startNo: 1,
    showLogo: true,
    showBank: true,
    showQr: true,
    showSignature: true,
    showSeal: true,
    showTerms: true,
    showDeclaration: true,
    terms: 'Standard warranty terms apply. Subject to Ahmedabad Jurisdiction.',
    declaration: 'All products are supplied in original factory packing and conditions are verified.',
    facebook: 'facebook.com/krishna',
    instagram: 'instagram.com/krishna',
    linkedin: 'linkedin.com/company/krishna',
    youtube: 'youtube.com/krishna'
  }
];

const DEFAULT_PRODUCTS = [
  { id: '1', companyId: '1', name: 'Silifix White Silicone Sealant', sku: 'SFX-SL-WT-01', category: 'Silicone Sealant', hsn: '32141000', gstRate: 18, unit: 'Box', piecesPerBox: 24, stockBoxes: 150 },
  { id: '2', companyId: '1', name: 'Silifix Clear Silicone Sealant', sku: 'SFX-SL-CL-02', category: 'Silicone Sealant', hsn: '32141000', gstRate: 18, unit: 'Box', piecesPerBox: 24, stockBoxes: 120 },
  { id: '3', companyId: '1', name: 'Silifix PU Foam Max Expansion', sku: 'SFX-PU-FM-03', category: 'PU Foam', hsn: '39095000', gstRate: 18, unit: 'Box', piecesPerBox: 12, stockBoxes: 80 },
  { id: '4', companyId: '1', name: 'Silifix Heavy Duty Construction Adhesive', sku: 'SFX-AD-HD-04', category: 'Adhesive', hsn: '35069190', gstRate: 18, unit: 'Box', piecesPerBox: 30, stockBoxes: 45 },
  { id: '5', companyId: '1', name: 'Silifix Acrylic Joint Chemical', sku: 'SFX-CC-AC-05', category: 'Construction Chemicals', hsn: '38244000', gstRate: 18, unit: 'Box', piecesPerBox: 15, stockBoxes: 15 },
  
  // Seed some products for Company 2 (Krishna Enterprises)
  { id: '6', companyId: '2', name: 'KE Economy Sealant White', sku: 'KE-SL-WT-06', category: 'Silicone Sealant', hsn: '32141000', gstRate: 18, unit: 'Box', piecesPerBox: 24, stockBoxes: 90 },
  { id: '7', companyId: '2', name: 'KE Premium PU Foam', sku: 'KE-PU-FM-07', category: 'PU Foam', hsn: '39095000', gstRate: 18, unit: 'Box', piecesPerBox: 15, stockBoxes: 35 }
];

const DEFAULT_LEADS = [
  { id: 'LD-2026-001', companyId: '1', name: 'Apex Infra Projects', contactPerson: 'Mr. Rajesh Verma', email: 'rajesh@apexinfra.com', phone: '9876543210', location: 'Mumbai, MH', productInterested: 'Silifix White Silicone Sealant', qtyRequested: 50, status: 'New', notes: 'Interested in bulk dealership. Inquired via web form.', date: '2026-07-10' },
  { id: 'LD-2026-002', companyId: '1', name: 'Gaurav Distributors', contactPerson: 'Gaurav Patel', email: 'info@gauravdistributors.com', phone: '9123456789', location: 'Ahmedabad, GJ', productInterested: 'Silifix PU Foam Max Expansion', qtyRequested: 100, status: 'Contacted', notes: 'Requires quotation with transport pricing.', date: '2026-07-12' },
  { id: 'LD-2026-003', companyId: '1', name: 'Royal Builders & Developers', contactPerson: 'Anil Mehta', email: 'mehta@royalbuilders.in', phone: '9345678901', location: 'Pune, MH', productInterested: 'Silifix Clear Silicone Sealant', qtyRequested: 20, status: 'Quotation Sent', notes: 'Quote sent, waiting for feedback.', date: '2026-07-14' },
  
  // Company 2 Lead
  { id: 'LD-2026-004', companyId: '2', name: 'Baroda Chemical Suppliers', contactPerson: 'Ketan Shah', email: 'ketan@barodachem.com', phone: '9565748392', location: 'Baroda, GJ', productInterested: 'KE Economy Sealant White', qtyRequested: 40, status: 'New', notes: 'Direct quote requested via email.', date: '2026-07-15' }
];

const DEFAULT_CUSTOMERS = [
  { id: 'CUST-001', companyId: '1', companyName: 'Apex Infra Projects', gstin: '27AAAAA1111A1Z1', contactPerson: 'Mr. Rajesh Verma', email: 'rajesh@apexinfra.com', phone: '9876543210', address: 'Plot 45, MIDC Industrial Area, Andheri East', city: 'Mumbai', state: 'Maharashtra', stateCode: '27', balance: 0 },
  { id: 'CUST-002', companyId: '1', companyName: 'Royal Builders & Developers', gstin: '27BBBBB2222B1Z2', contactPerson: 'Anil Mehta', email: 'mehta@royalbuilders.in', phone: '9345678901', address: 'Royal Plaza, Senapati Bapat Road', city: 'Pune', state: 'Maharashtra', stateCode: '27', balance: 45000 },
  { id: 'CUST-003', companyId: '2', companyName: 'Baroda Chemical Suppliers', gstin: '24AAAAA3333A1Z3', contactPerson: 'Ketan Shah', email: 'ketan@barodachem.com', phone: '9565748392', address: 'Chemical Market Odhav', city: 'Ahmedabad', state: 'Gujarat', stateCode: '24', balance: 0 }
];

const DEFAULT_SUPPLIERS = [
  { id: 'SUPP-001', companyId: '1', companyName: 'Silifix Polymers Ltd', gstin: '24SUPPL1234S1Z0', contactPerson: 'K. Patel', email: 'supply@silifixpolymers.com', phone: '9988776655', address: 'Chemical Zone, GIDC', city: 'Vapi', state: 'Gujarat', stateCode: '24', balance: 0 },
  { id: 'SUPP-002', companyId: '2', companyName: 'Guj Polymer Additives', gstin: '24SUPPL8822G1Z1', contactPerson: 'S. Rawal', email: 'rawal@gujpolymer.com', phone: '9822331144', address: 'GIDC Naroda', city: 'Ahmedabad', state: 'Gujarat', stateCode: '24', balance: 0 }
];

const DEFAULT_QUOTATIONS = [
  { id: 'QTN-SIL/2026/001', companyId: '1', leadId: 'LD-2026-003', customerName: 'Royal Builders & Developers', customerGstin: '27BBBBB2222B1Z2', date: '2026-07-14', validUntil: '2026-08-14', items: [
    { productId: '2', description: 'Silifix Clear Silicone Sealant', hsn: '32141000', gstRate: 18, boxQty: 20, piecesPerBox: 24, totalPieces: 480, rate: 1560, amount: 31200 }
  ], subtotal: 31200, cgst: 2808, sgst: 2808, igst: 0, transport: 1500, grandTotal: 38316, status: 'Active' }
];

const DEFAULT_CHALLANS = [];
const DEFAULT_INVOICES = [
  { 
    id: 'SIL/2026/001', 
    companyId: '1',
    date: '2026-07-14', 
    customerName: 'Royal Builders & Developers', 
    customerGstin: '27BBBBB2222B1Z2', 
    billingAddress: 'Royal Plaza, Senapati Bapat Road, Pune, Maharashtra',
    stateCode: '27',
    items: [
      { productId: '2', description: 'Silifix Clear Silicone Sealant', hsn: '32141000', gstRate: 18, boxQty: 5, piecesPerBox: 24, totalPieces: 120, rate: 1560, amount: 7800 }
    ], 
    subtotal: 7800, 
    cgst: 702, 
    sgst: 702, 
    igst: 0, 
    transport: 500, 
    grandTotal: 9704, 
    status: 'Unpaid' 
  }
];

const DEFAULT_PAYMENTS = [
  { id: 'PAY-001', companyId: '1', date: '2026-07-14', invoiceId: 'SIL/2026/001', customerName: 'Royal Builders & Developers', amount: 5000, paymentMode: 'NEFT', transactionId: 'TXN99283741' }
];

const DEFAULT_EXPENSES = [
  { id: 'EXP-001', companyId: '1', date: '2026-07-12', category: 'Logistics', amount: 2400, description: 'Sample shipping to new dealer in Gujarat.' },
  { id: 'EXP-002', companyId: '1', date: '2026-07-13', category: 'Marketing', amount: 1500, description: 'Catalog printing and samples.' }
];

const DEFAULT_AUDIT_LOGS = [
  { timestamp: '2026-07-15T10:00:00.000Z', user: 'Admin', action: 'System Initialized', details: 'Database configured with multi-company support.' }
];

export const getDb = () => {
  const dbKeys = ['companies', 'products', 'leads', 'customers', 'suppliers', 'quotations', 'challans', 'invoices', 'payments', 'expenses', 'auditLogs'];
  const db = {};
  
  dbKeys.forEach(key => {
    const data = localStorage.getItem(`silifix_${key}`);
    if (data) {
      db[key] = JSON.parse(data);
    } else {
      let defaultValue;
      if (key === 'companies') defaultValue = DEFAULT_COMPANIES;
      else if (key === 'products') defaultValue = DEFAULT_PRODUCTS;
      else if (key === 'leads') defaultValue = DEFAULT_LEADS;
      else if (key === 'customers') defaultValue = DEFAULT_CUSTOMERS;
      else if (key === 'suppliers') defaultValue = DEFAULT_SUPPLIERS;
      else if (key === 'quotations') defaultValue = DEFAULT_QUOTATIONS;
      else if (key === 'challans') defaultValue = DEFAULT_CHALLANS;
      else if (key === 'invoices') defaultValue = DEFAULT_INVOICES;
      else if (key === 'payments') defaultValue = DEFAULT_PAYMENTS;
      else if (key === 'expenses') defaultValue = DEFAULT_EXPENSES;
      else if (key === 'auditLogs') defaultValue = DEFAULT_AUDIT_LOGS;
      
      localStorage.setItem(`silifix_${key}`, JSON.stringify(defaultValue));
      db[key] = defaultValue;
    }
  });
  
  return db;
};

export const saveDb = (db) => {
  Object.keys(db).forEach(key => {
    localStorage.setItem(`silifix_${key}`, JSON.stringify(db[key]));
  });
};

export const resetDb = () => {
  const keys = ['companies', 'products', 'leads', 'customers', 'suppliers', 'quotations', 'challans', 'invoices', 'payments', 'expenses', 'auditLogs'];
  keys.forEach(k => localStorage.removeItem(`silifix_${k}`));
  return getDb();
};

// Company Management CRUD Operations
export const addCompany = (companyData) => {
  const db = getDb();
  const newId = String(db.companies.length + 1);
  const newCompany = {
    id: newId,
    name: companyData.name,
    legalName: companyData.legalName || companyData.name,
    businessType: companyData.businessType || '',
    ownerName: companyData.ownerName || '',
    contactPerson: companyData.contactPerson || '',
    mobile: companyData.mobile || '',
    altMobile: companyData.altMobile || '',
    email: companyData.email || '',
    website: companyData.website || '',
    addressLine1: companyData.addressLine1 || '',
    addressLine2: companyData.addressLine2 || '',
    city: companyData.city || '',
    district: companyData.district || '',
    state: companyData.state || 'Maharashtra',
    country: companyData.country || 'India',
    pinCode: companyData.pinCode || '',
    gstin: companyData.gstin || '',
    pan: companyData.pan || '',
    cin: companyData.cin || '',
    msme: companyData.msme || '',
    iec: companyData.iec || '',
    bankName: companyData.bankName || '',
    bankHolder: companyData.bankHolder || companyData.name,
    bankAccount: companyData.bankAccount || '',
    bankIfsc: companyData.bankIfsc || '',
    bankBranch: companyData.bankBranch || '',
    bankSwift: companyData.bankSwift || '',
    upiId: companyData.upiId || '',
    logo: companyData.logo || companyData.name[0],
    isActive: true,
    isDefault: false,
    invoicePrefix: companyData.invoicePrefix || `${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    challanPrefix: companyData.challanPrefix || `DC-${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    quotationPrefix: companyData.quotationPrefix || `QTN-${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    purchasePrefix: companyData.purchasePrefix || `PO-${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    creditPrefix: companyData.creditPrefix || `CN-${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    debitPrefix: companyData.debitPrefix || `DN-${companyData.name.substring(0,3).toUpperCase()}/2026/`,
    startNo: Number(companyData.startNo || 1),
    showLogo: companyData.showLogo !== false,
    showBank: companyData.showBank !== false,
    showQr: companyData.showQr !== false,
    showSignature: companyData.showSignature !== false,
    showSeal: companyData.showSeal !== false,
    showTerms: companyData.showTerms !== false,
    showDeclaration: companyData.showDeclaration !== false,
    terms: companyData.terms || 'Subject to Jurisdiction.',
    declaration: companyData.declaration || 'We declare that all details are correct.',
    facebook: companyData.facebook || '',
    instagram: companyData.instagram || '',
    linkedin: companyData.linkedin || '',
    youtube: companyData.youtube || ''
  };

  db.companies.push(newCompany);
  addAuditLog(db, 'Super Admin', 'Company Added', `New company ${companyData.name} registered with prefix ${newCompany.invoicePrefix}`);
  saveDb(db);
  return newCompany;
};

export const editCompany = (id, companyData) => {
  const db = getDb();
  const idx = db.companies.findIndex(c => c.id === id);
  if (idx !== -1) {
    db.companies[idx] = {
      ...db.companies[idx],
      ...companyData
    };
    addAuditLog(db, 'Super Admin', 'Company Updated', `Updated company profile details for: ${db.companies[idx].name}`);
    saveDb(db);
  }
  return db.companies;
};

export const deleteCompany = (id) => {
  const db = getDb();
  const idx = db.companies.findIndex(c => c.id === id);
  if (idx !== -1) {
    const compName = db.companies[idx].name;
    // Don't delete if it is default
    if (db.companies[idx].isDefault) {
      alert('Cannot delete the default company. Set another company as default first.');
      return db.companies;
    }
    db.companies.splice(idx, 1);
    addAuditLog(db, 'Super Admin', 'Company Deleted', `Deleted company profile: ${compName}`);
    saveDb(db);
  }
  return db.companies;
};

export const toggleCompanyStatus = (id) => {
  const db = getDb();
  const idx = db.companies.findIndex(c => c.id === id);
  if (idx !== -1) {
    db.companies[idx].isActive = !db.companies[idx].isActive;
    addAuditLog(db, 'Super Admin', 'Company Status Toggled', `Company ${db.companies[idx].name} status set to ${db.companies[idx].isActive ? 'Active' : 'Inactive'}`);
    saveDb(db);
  }
  return db.companies;
};

export const setDefaultCompany = (id) => {
  const db = getDb();
  db.companies.forEach(c => {
    c.isDefault = c.id === id;
  });
  const comp = db.companies.find(c => c.id === id);
  addAuditLog(db, 'Super Admin', 'Default Company Changed', `Set ${comp ? comp.name : id} as default billing entity.`);
  saveDb(db);
  return db.companies;
};

// CRM and ERP Helper Functions (Modified to support active companyId mapping)
export const addLead = (leadData, activeCompanyId = '1') => {
  const db = getDb();
  const nextNum = String(db.leads.length + 1).padStart(3, '0');
  const newLead = {
    id: `LD-2026-${nextNum}`,
    companyId: activeCompanyId,
    name: leadData.name,
    contactPerson: leadData.contactPerson || '',
    email: leadData.email,
    phone: leadData.phone,
    location: leadData.location || '',
    productInterested: leadData.productInterested || '',
    qtyRequested: Number(leadData.qtyRequested || 0),
    status: 'New',
    notes: leadData.notes || '',
    date: new Date().toISOString().split('T')[0]
  };
  
  db.leads.unshift(newLead);
  addAuditLog(db, 'Sales', 'Lead Created', `New lead generated for ${leadData.name} (${newLead.id})`);
  saveDb(db);
  return newLead;
};

export const updateLeadStatus = (leadId, newStatus) => {
  const db = getDb();
  const leadIndex = db.leads.findIndex(l => l.id === leadId);
  if (leadIndex !== -1) {
    const lead = db.leads[leadIndex];
    const oldStatus = lead.status;
    lead.status = newStatus;
    
    // Automatically create a Customer record when lead is Won
    if (newStatus === 'Won') {
      const customerExists = db.customers.some(c => c.companyName === lead.name && c.companyId === lead.companyId);
      if (!customerExists) {
        const nextCustNum = String(db.customers.length + 1).padStart(3, '0');
        db.customers.push({
          id: `CUST-${nextCustNum}`,
          companyId: lead.companyId,
          companyName: lead.name,
          gstin: '27AAAAA1234A1Z0', // Mock placeholder GSTIN
          contactPerson: lead.contactPerson || lead.name,
          email: lead.email,
          phone: lead.phone,
          address: lead.location || 'Pending Details',
          city: lead.location ? lead.location.split(',')[0].trim() : 'Mumbai',
          state: lead.location && lead.location.includes(',') ? lead.location.split(',')[1].trim() : 'Maharashtra',
          stateCode: '27',
          balance: 0
        });
      }
    }
    
    addAuditLog(db, 'Sales', 'Lead Updated', `Lead ${leadId} status changed from ${oldStatus} to ${newStatus}`);
    saveDb(db);
  }
  return db.leads;
};

export const convertLeadToQuotation = (leadId, itemDetails) => {
  const db = getDb();
  const lead = db.leads.find(l => l.id === leadId);
  if (!lead) return null;
  
  const compId = lead.companyId || '1';
  const company = db.companies.find(c => c.id === compId) || db.companies[0];

  const prefix = company.quotationPrefix || 'QTN-SIL/2026/';
  const qtnCount = db.quotations.filter(q => q.companyId === compId).length + 1;
  const quoteId = `${prefix}${String(qtnCount).padStart(3, '0')}`;
  
  // Calculate Totals
  const items = itemDetails.map(item => {
    const product = db.products.find(p => p.id === item.productId);
    const amount = item.boxQty * (item.rate || 1500);
    return {
      productId: item.productId,
      description: product ? product.name : item.name,
      hsn: product ? product.hsn : '32141000',
      gstRate: product ? product.gstRate : 18,
      boxQty: Number(item.boxQty),
      piecesPerBox: product ? product.piecesPerBox : 24,
      totalPieces: Number(item.boxQty) * (product ? product.piecesPerBox : 24),
      rate: Number(item.rate),
      amount: amount
    };
  });
  
  const subtotal = items.reduce((acc, curr) => acc + curr.amount, 0);
  const gstVal = subtotal * 0.18; // Default 18%
  const isOutstate = lead.location && !lead.location.toLowerCase().includes(company.state.toLowerCase().substring(0, 4));
  
  const newQuote = {
    id: quoteId,
    companyId: compId,
    leadId: leadId,
    customerName: lead.name,
    customerGstin: '27AAAAA1234A1Z0',
    date: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: items,
    subtotal: subtotal,
    cgst: isOutstate ? 0 : gstVal / 2,
    sgst: isOutstate ? 0 : gstVal / 2,
    igst: isOutstate ? gstVal : 0,
    transport: 1000,
    grandTotal: subtotal + gstVal + 1000,
    status: 'Active'
  };
  
  db.quotations.unshift(newQuote);
  
  // Update lead status
  const leadIndex = db.leads.findIndex(l => l.id === leadId);
  if (leadIndex !== -1) {
    db.leads[leadIndex].status = 'Quotation Sent';
  }
  
  addAuditLog(db, 'Sales', 'Quotation Generated', `Quotation ${quoteId} created from Lead ${leadId}`);
  saveDb(db);
  return newQuote;
};

export const createInvoiceFromQuotation = (qtnId, customerDetails = {}) => {
  const db = getDb();
  const quote = db.quotations.find(q => q.id === qtnId);
  if (!quote) return null;
  
  const compId = quote.companyId || '1';
  const company = db.companies.find(c => c.id === compId) || db.companies[0];

  const prefix = company.invoicePrefix || 'SIL/2026/';
  const invCount = db.invoices.filter(i => i.companyId === compId).length + 1;
  const invoiceId = `${prefix}${String(invCount).padStart(3, '0')}`;
  
  // Deduct Inventory for each product item
  quote.items.forEach(item => {
    const productIndex = db.products.findIndex(p => p.id === item.productId);
    if (productIndex !== -1) {
      const oldStock = db.products[productIndex].stockBoxes;
      const newStock = Math.max(0, oldStock - item.boxQty);
      db.products[productIndex].stockBoxes = newStock;
      
      addAuditLog(db, 'Store Manager', 'Inventory Deducted', 
        `Product SKU ${db.products[productIndex].sku}: ${oldStock} -> ${newStock} Boxes (${oldStock * db.products[productIndex].piecesPerBox} -> ${newStock * db.products[productIndex].piecesPerBox} Pcs) on Invoice ${invoiceId}`
      );
    }
  });
  
  const newInvoice = {
    id: invoiceId,
    companyId: compId,
    quotationId: qtnId,
    customerName: quote.customerName,
    customerGstin: customerDetails.gstin || quote.customerGstin,
    date: new Date().toISOString().split('T')[0],
    billingAddress: customerDetails.address || 'Company HQ, Industrial Zone',
    stateCode: customerDetails.stateCode || '27',
    items: quote.items,
    subtotal: quote.subtotal,
    cgst: quote.cgst,
    sgst: quote.sgst,
    igst: quote.igst,
    transport: quote.transport,
    grandTotal: quote.grandTotal,
    status: 'Unpaid'
  };
  
  // Add to Invoices
  db.invoices.unshift(newInvoice);
  
  // Update Quotation Status to Invoiced
  quote.status = 'Invoiced';
  
  // Update Customer ledger balance
  const customer = db.customers.find(c => c.companyName === quote.customerName && c.companyId === compId);
  if (customer) {
    customer.balance += newInvoice.grandTotal;
  }
  
  // Also create a Delivery Challan automatically
  const dcPrefix = company.challanPrefix || 'DC-SIL/2026/';
  const dcCount = db.challans.filter(dc => dc.companyId === compId).length + 1;
  const challanId = `${dcPrefix}${String(dcCount).padStart(3, '0')}`;
  
  db.challans.unshift({
    id: challanId,
    companyId: compId,
    invoiceId: invoiceId,
    customerName: quote.customerName,
    date: new Date().toISOString().split('T')[0],
    items: quote.items.map(i => ({ description: i.description, boxQty: i.boxQty, totalPieces: i.totalPieces, unit: 'Box' })),
    status: 'Delivered'
  });
  
  addAuditLog(db, 'Accountant', 'Invoice Created', `Invoice ${invoiceId} and Challan ${challanId} generated, stock updated.`);
  saveDb(db);
  return newInvoice;
};

// Save a generic manual invoice
export const saveInvoice = (invoiceData, activeCompanyId = '1') => {
  const db = getDb();
  
  const compId = invoiceData.companyId || activeCompanyId;
  const company = db.companies.find(c => c.id === compId) || db.companies[0];

  const prefix = company.invoicePrefix || 'SIL/2026/';
  const invCount = db.invoices.filter(i => i.companyId === compId).length + 1;
  const invoiceId = `${prefix}${String(invCount).padStart(3, '0')}`;
  
  // Inventory deduction
  invoiceData.items.forEach(item => {
    const productIndex = db.products.findIndex(p => p.id === item.productId);
    if (productIndex !== -1) {
      const oldStock = db.products[productIndex].stockBoxes;
      db.products[productIndex].stockBoxes = Math.max(0, oldStock - Number(item.boxQty));
      
      addAuditLog(db, 'Store Manager', 'Inventory Deducted', 
        `SKU ${db.products[productIndex].sku}: ${oldStock} -> ${db.products[productIndex].stockBoxes} Boxes`
      );
    }
  });

  const subtotal = invoiceData.items.reduce((acc, curr) => acc + (curr.boxQty * curr.rate), 0);
  const gstRate = 18; // Default GST
  const gstAmount = subtotal * (gstRate / 100);
  
  // MH code is 27
  const isOutstate = invoiceData.stateCode !== company.stateCode;

  const newInvoice = {
    id: invoiceId,
    companyId: compId,
    date: invoiceData.date || new Date().toISOString().split('T')[0],
    customerName: invoiceData.customerName,
    customerGstin: invoiceData.customerGstin,
    billingAddress: invoiceData.billingAddress || 'Billing Address',
    stateCode: invoiceData.stateCode,
    items: invoiceData.items.map(item => {
      const prod = db.products.find(p => p.id === item.productId) || {};
      return {
        productId: item.productId,
        description: prod.name || item.description,
        hsn: prod.hsn || '32141000',
        gstRate: prod.gstRate || 18,
        boxQty: Number(item.boxQty),
        piecesPerBox: prod.piecesPerBox || 24,
        totalPieces: Number(item.boxQty) * (prod.piecesPerBox || 24),
        rate: Number(item.rate),
        amount: Number(item.boxQty) * Number(item.rate)
      };
    }),
    subtotal: subtotal,
    cgst: isOutstate ? 0 : gstAmount / 2,
    sgst: isOutstate ? 0 : gstAmount / 2,
    igst: isOutstate ? gstAmount : 0,
    transport: Number(invoiceData.transport || 0),
    grandTotal: subtotal + gstAmount + Number(invoiceData.transport || 0),
    status: 'Unpaid'
  };

  db.invoices.unshift(newInvoice);

  // Add Challan
  const dcPrefix = company.challanPrefix || 'DC-SIL/2026/';
  const dcCount = db.challans.filter(dc => dc.companyId === compId).length + 1;
  const dcId = `${dcPrefix}${String(dcCount).padStart(3, '0')}`;
  
  db.challans.unshift({
    id: dcId,
    companyId: compId,
    invoiceId: invoiceId,
    customerName: invoiceData.customerName,
    date: newInvoice.date,
    items: newInvoice.items.map(i => ({ description: i.description, boxQty: i.boxQty, totalPieces: i.totalPieces, unit: 'Box' })),
    status: 'Delivered'
  });

  // Update customer ledger
  const customer = db.customers.find(c => c.companyName === invoiceData.customerName && c.companyId === compId);
  if (customer) {
    customer.balance += newInvoice.grandTotal;
  }

  addAuditLog(db, 'Accountant', 'GST Invoice Created', `Created invoice ${invoiceId} and deducted stock.`);
  saveDb(db);
  return newInvoice;
};

export const addPayment = (paymentData) => {
  const db = getDb();
  const nextPayNum = String(db.payments.length + 1).padStart(3, '0');
  const payId = `PAY-${nextPayNum}`;
  
  const invoice = db.invoices.find(i => i.id === paymentData.invoiceId);
  const compId = invoice ? invoice.companyId : '1';

  const payment = {
    id: payId,
    companyId: compId,
    date: paymentData.date || new Date().toISOString().split('T')[0],
    invoiceId: paymentData.invoiceId,
    customerName: paymentData.customerName,
    amount: Number(paymentData.amount),
    paymentMode: paymentData.paymentMode,
    transactionId: paymentData.transactionId || 'N/A'
  };
  
  db.payments.unshift(payment);
  
  // Update invoice status if fully paid
  if (invoice) {
    const invoicePayments = db.payments.filter(p => p.invoiceId === invoice.id);
    const totalPaid = invoicePayments.reduce((acc, curr) => acc + curr.amount, 0);
    
    if (totalPaid >= invoice.grandTotal) {
      invoice.status = 'Paid';
    } else if (totalPaid > 0) {
      invoice.status = 'Partially Paid';
    }
  }
  
  // Deduct from customer ledger balance
  const customer = db.customers.find(c => c.companyName === paymentData.customerName && c.companyId === compId);
  if (customer) {
    customer.balance = Math.max(0, customer.balance - Number(paymentData.amount));
  }
  
  addAuditLog(db, 'Accountant', 'Payment Received', `Recorded payment of ₹${paymentData.amount} for invoice ${paymentData.invoiceId}`);
  saveDb(db);
  return payment;
};

export const adjustStock = (productId, boxesAdded) => {
  const db = getDb();
  const prodIndex = db.products.findIndex(p => p.id === productId);
  if (prodIndex !== -1) {
    const oldStock = db.products[prodIndex].stockBoxes;
    db.products[prodIndex].stockBoxes += Number(boxesAdded);
    
    addAuditLog(db, 'Store Manager', 'Manual Stock Adjustment', 
      `SKU ${db.products[prodIndex].sku}: ${oldStock} -> ${db.products[prodIndex].stockBoxes} Boxes`
    );
    saveDb(db);
  }
  return db.products;
};

// Audit logging helper
function addAuditLog(db, user, action, details) {
  db.auditLogs.unshift({
    timestamp: new Date().toISOString(),
    user: user,
    action: action,
    details: details
  });
}
