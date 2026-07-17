import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { getDb, saveDb, addLead } from './services/mockDb';
import { Menu, X, Sun, Moon, Bell, Info } from 'lucide-react';

// Public pages
import Home from './components/public/Home';
import About from './components/public/About';
import Products from './components/public/Products';
import Applications from './components/public/Applications';
import Gallery from './components/public/Gallery';
import Contact from './components/public/Contact';
import Inquiry from './components/public/Inquiry';
import Quote from './components/public/Quote';

// Admin pages
import AdminSidebar from './components/admin/Sidebar';
import AdminDashboard from './components/admin/Dashboard';
import AdminLeads from './components/admin/Leads';
import AdminInventory from './components/admin/Inventory';
import AdminSales from './components/admin/Sales';
import AdminReports from './components/admin/Reports';
import AdminSettings from './components/admin/Settings';
import InvoiceDetail from './components/admin/InvoiceDetail';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('silifix_dark') === 'true';
  });
  
  // Active company state
  const [activeCompanyId, setActiveCompanyId] = useState(() => {
    const db = getDb();
    const def = db.companies.find(c => c.isDefault && c.isActive);
    return def ? def.id : '1';
  });

  // Real-time admin notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Low Stock Warning', message: 'Silifix Acrylic Joint Chemical is below 20 boxes.', type: 'warning', read: false, time: '10 mins ago' },
    { id: 2, title: 'Outstanding Balance', message: 'Royal Builders has ₹45,000 pending payment.', type: 'info', read: false, time: '2 hours ago' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [dbVer, setDbVer] = useState(0); // Trigger page re-render on database edits

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('silifix_dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('silifix_dark', 'false');
    }
  }, [darkMode]);

  const triggerDbRefresh = () => {
    setDbVer(v => v + 1);
  };

  // Intercept public website submissions and trigger admin alerts
  const handleNewInquiryAlert = (lead) => {
    const newNotify = {
      id: Date.now(),
      title: 'New Lead Generated',
      message: `${lead.name} inquired for ${lead.qtyRequested} boxes of ${lead.productInterested}`,
      type: 'success',
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotify, ...prev]);
    
    alert(`[WhatsApp & Email Notification to Admin]\n\nDear Admin,\n\nNew Lead Recieved from Website:\nCompany: ${lead.name}\nProduct: ${lead.productInterested}\nQty: ${lead.qtyRequested} Boxes\nPhone: ${lead.phone}\nStatus: New Lead created in CRM!`);
  };

  return (
    <Router>
      <div className={`min-h-screen flex flex-col transition-colors duration-200 ${darkMode ? 'dark bg-[#060913]' : 'bg-[#f8fafc]'}`}>
        
        <Routes>
          {/* Public Layout */}
          <Route path="/*" element={
            <PublicLayout 
              darkMode={darkMode} 
              setDarkMode={setDarkMode} 
              onInquirySubmit={handleNewInquiryAlert}
              triggerDbRefresh={triggerDbRefresh}
              activeCompanyId={activeCompanyId}
            />
          } />
          
          {/* Admin Layout */}
          <Route path="/admin/*" element={
            <AdminLayout 
              darkMode={darkMode} 
              setDarkMode={setDarkMode} 
              notifications={notifications} 
              setNotifications={setNotifications}
              showNotifications={showNotifications}
              setShowNotifications={setShowNotifications}
              dbVer={dbVer}
              triggerDbRefresh={triggerDbRefresh}
              activeCompanyId={activeCompanyId}
              setActiveCompanyId={setActiveCompanyId}
            />
          } />
        </Routes>

      </div>
    </Router>
  );
}

// Public Layout Container
function PublicLayout({ darkMode, setDarkMode, onInquirySubmit, triggerDbRefresh, activeCompanyId }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 glass-panel dark:glass-panel-dark border-b transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <span className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/30">S</span>
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">SILIFIX</span>
                <span className="text-xs uppercase font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 tracking-wider">Sealants</span>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
              <Link to="/about" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">About</Link>
              <Link to="/products" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Products</Link>
              <Link to="/applications" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Applications</Link>
              <Link to="/gallery" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Gallery</Link>
              <Link to="/contact" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Contact</Link>
              <Link to="/inquiry" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">Inquiry</Link>
              <Link to="/quote" className="inline-flex items-center justify-center px-4 py-2 text-sm font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">Request Quote</Link>
              
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <Link to="/admin" className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 border border-blue-600/30 dark:border-blue-400/30 px-3 py-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/35 transition">CRM Dashboard</Link>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel dark:glass-panel-dark border-b py-2 px-4 space-y-2 animate-fadeIn">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">About</Link>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Products</Link>
            <Link to="/applications" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Applications</Link>
            <Link to="/gallery" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Gallery</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Contact</Link>
            <Link to="/inquiry" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-700 dark:text-slate-200">Inquiry</Link>
            <Link to="/quote" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-center text-base font-bold rounded-lg text-white bg-blue-600 py-2.5">Request Quote</Link>
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block text-center py-2 border border-blue-600/35 rounded-lg text-blue-600 font-medium">CRM Dashboard</Link>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/inquiry" element={<Inquiry onInquirySubmit={onInquirySubmit} triggerDbRefresh={triggerDbRefresh} activeCompanyId={activeCompanyId} />} />
          <Route path="/quote" element={<Quote onInquirySubmit={onInquirySubmit} triggerDbRefresh={triggerDbRefresh} activeCompanyId={activeCompanyId} />} />
        </Routes>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 text-white mb-4">
              <span className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-lg">S</span>
              <span className="font-extrabold text-xl tracking-tight">SILIFIX</span>
            </div>
            <p className="text-sm">Premium quality industrial Silicone Sealants, PU Foams, adhesives, and specialty construction chemicals. Manufactured for peak reliability under extreme environments.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-white">Silicone Sealants</Link></li>
              <li><Link to="/products" className="hover:text-white">Polyurethane (PU) Foams</Link></li>
              <li><Link to="/products" className="hover:text-white">Acrylic Sealants</Link></li>
              <li><Link to="/products" className="hover:text-white">Construction Adhesives</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">About Company</Link></li>
              <li><Link to="/applications" className="hover:text-white">Industrial Applications</Link></li>
              <li><Link to="/gallery" className="hover:text-white">Photo Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact & Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <p className="text-sm mb-2">Corporate Office:</p>
            <p className="text-sm text-white mb-4">Silifix Chemicals India Pvt. Ltd.<br />MIDC Industrial Area, Mumbai, MH - 400059</p>
            <p className="text-sm">Email: sales@silifixsilicone.com<br />Phone: +91 22 2847 9900</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Silifix Silicone Sealant. All Rights Reserved. Designed for manufacturing & distribution excellence.</p>
        </div>
      </footer>
    </>
  );
}

// Admin Layout Container
function AdminLayout({ 
  darkMode, 
  setDarkMode, 
  notifications, 
  setNotifications, 
  showNotifications, 
  setShowNotifications, 
  dbVer, 
  triggerDbRefresh,
  activeCompanyId,
  setActiveCompanyId 
}) {
  const db = getDb();
  
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem('silifix_user')) || { username: 'Admin User', role: 'Admin' };
  });

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleRoleChange = (newRole) => {
    const updatedUser = { ...currentUser, role: newRole, username: `${newRole} Panel` };
    setCurrentUser(updatedUser);
    localStorage.setItem('silifix_user', JSON.stringify(updatedUser));
    
    // Non-Super Admins are locked into default company '1'
    if (newRole !== 'Admin') {
      setActiveCompanyId('1');
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const isSuperAdmin = currentUser.role === 'Admin';
  const activeCompanies = db.companies.filter(c => c.isActive);
  const activeCompany = db.companies.find(c => c.id === activeCompanyId) || db.companies[0];

  return (
    <div className="flex flex-1 overflow-hidden h-screen">
      {/* Admin Sidebar */}
      <AdminSidebar role={currentUser.role} />

      {/* Main Admin Screen */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Admin Navbar */}
        <header className="h-16 glass-panel dark:glass-panel-dark border-b flex justify-between items-center px-6 z-10 no-print">
          <div className="flex items-center space-x-3">
            <span className="font-bold text-lg text-slate-850 dark:text-slate-200">ERP + CRM Portal</span>
            
            {/* Header Company Switcher Dropdown */}
            <div className="flex items-center space-x-1.5 border-l pl-3 ml-1 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Company:</span>
              {isSuperAdmin ? (
                <select
                  value={activeCompanyId}
                  onChange={(e) => setActiveCompanyId(e.target.value)}
                  className="text-xs font-bold rounded border bg-slate-50 dark:bg-slate-900 px-2 py-1 outline-none text-blue-650 dark:text-blue-400 border-slate-300 dark:border-slate-700"
                >
                  {activeCompanies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              ) : (
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{activeCompany.name}</span>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            
            {/* Role Switcher for Demo */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Role:</span>
              <select 
                value={currentUser.role} 
                onChange={(e) => handleRoleChange(e.target.value)}
                className="text-xs rounded border bg-slate-50 dark:bg-slate-900 px-2 py-1 outline-none text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700"
              >
                <option value="Admin">Super Admin</option>
                <option value="Sales">Sales</option>
                <option value="Accountant">Accountant</option>
                <option value="Store Manager">Store Manager</option>
              </select>
            </div>

            {/* Dark Mode toggle */}
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications Menu */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)} 
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 glass-panel dark:glass-panel-dark rounded-xl shadow-2xl border p-4 z-50">
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm">Notifications ({unreadCount})</span>
                    <button onClick={markAllRead} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">Mark read</button>
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-center text-xs text-slate-400 py-4">No notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className={`p-2 rounded-lg text-xs border ${n.read ? 'border-transparent' : 'border-blue-500/10 bg-blue-500/5'}`}>
                          <div className="flex justify-between font-semibold mb-0.5">
                            <span className={n.type === 'warning' ? 'text-amber-500' : 'text-blue-500'}>{n.title}</span>
                            <span className="text-[10px] text-slate-400 font-normal">{n.time}</span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex items-center space-x-2 border-l pl-4 dark:border-slate-800">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold text-xs uppercase shadow-sm">
                {currentUser.role.substring(0, 2)}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold">{currentUser.username}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">{currentUser.role}</p>
              </div>
            </div>

          </div>
        </header>

        {/* Scrollable Sub-Panel Outlet */}
        <div className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<AdminDashboard dbVer={dbVer} activeCompanyId={activeCompanyId} />} />
            <Route path="/leads" element={<AdminLeads dbVer={dbVer} triggerDbRefresh={triggerDbRefresh} userRole={currentUser.role} activeCompanyId={activeCompanyId} />} />
            <Route path="/inventory" element={<AdminInventory dbVer={dbVer} triggerDbRefresh={triggerDbRefresh} userRole={currentUser.role} activeCompanyId={activeCompanyId} />} />
            <Route path="/sales" element={<AdminSales dbVer={dbVer} triggerDbRefresh={triggerDbRefresh} userRole={currentUser.role} activeCompanyId={activeCompanyId} />} />
            <Route path="/sales/invoice/:id" element={<InvoiceDetail dbVer={dbVer} />} />
            <Route path="/reports" element={<AdminReports dbVer={dbVer} userRole={currentUser.role} activeCompanyId={activeCompanyId} />} />
            <Route path="/settings" element={<AdminSettings dbVer={dbVer} triggerDbRefresh={triggerDbRefresh} userRole={currentUser.role} activeCompanyId={activeCompanyId} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
