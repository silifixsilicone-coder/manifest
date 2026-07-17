import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDb } from '../../services/mockDb';
import { Search, Eye, Filter } from 'lucide-react';

function Products() {
  const { products } = getDb();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Silicone Sealant', 'PU Foam', 'Adhesive', 'Construction Chemicals'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInquire = (productName) => {
    navigate(`/inquiry?product=${encodeURIComponent(productName)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">Our Premium Product Catalog</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Browse our high-performance silicone sealants, PU expanding foams, fast-curing adhesives, and specialized construction chemicals.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search by name or SKU..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input dark:glass-input-dark focus:outline-none text-slate-800 dark:text-slate-100"
          />
          <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition ${
                activeCategory === cat 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20' 
                  : 'bg-white/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-slate-500">No products match your search/filter criteria.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(p => (
            <div key={p.id} className="glass-card dark:glass-card-dark rounded-2xl border overflow-hidden flex flex-col justify-between">
              
              {/* Product Visual Mockup */}
              <div className="bg-slate-950 h-48 flex flex-col justify-between p-4 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-slate-900 to-slate-950"></div>
                <div className="z-10 flex justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-600/20 text-blue-400 border border-blue-500/20">{p.category}</span>
                  <span className="text-[10px] font-mono text-slate-400">{p.sku}</span>
                </div>
                <div className="z-10 text-center pb-2">
                  <div className="h-20 w-8 mx-auto bg-gradient-to-t from-slate-700 to-slate-400 rounded shadow-md border border-slate-500/40 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-widest rotate-6">
                    SFX
                  </div>
                </div>
              </div>

              {/* Product Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{p.name}</h3>
                  <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6">
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                      <span>HSN Code:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{p.hsn}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                      <span>GST Rate:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{p.gstRate}%</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                      <span>Standard Unit:</span>
                      <span className="text-slate-700 dark:text-slate-300">{p.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Packing Capacity:</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400">{p.piecesPerBox} Pcs / Box</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleInquire(p.name)} 
                    className="w-full text-center py-2 px-3 text-xs font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition"
                  >
                    Quick Inquiry
                  </button>
                  <button 
                    onClick={() => navigate(`/quote?product=${encodeURIComponent(p.name)}`)} 
                    className="w-full text-center py-2 px-3 text-xs font-bold rounded-lg text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Get Quote
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;
