import React, { useState } from 'react';

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const galleryItems = [
    { id: 1, title: 'White Sealant Cartridges', category: 'Products', info: 'Automated cartridge filling line output.' },
    { id: 2, title: 'Facade Glazing Project', category: 'Projects', info: 'Double-glazed facade sealing in commercial tower.' },
    { id: 3, title: 'PU Foam Quality Test', category: 'Manufacturing', info: 'Canister pressure and expansion ratio validation.' },
    { id: 4, title: 'Warehouse Storage', category: 'Manufacturing', info: 'Boxed inventory sorted by SKU and batch number.' },
    { id: 5, title: 'Concrete Joints Sealing', category: 'Projects', info: 'Sealing runway joints with high-elasticity chemical.' },
    { id: 6, title: 'Acrylic Sealant Tube Packing', category: 'Products', info: 'Acrylic white formulation tubes ready for dispatch.' }
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">Media Gallery</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Take a look inside our modern product packing lines, laboratory quality checks, and real-world construction installations.</p>
      </div>

      {/* Filter Buttons */}
      <div className="flex justify-center space-x-3 mb-10">
        {['All', 'Products', 'Manufacturing', 'Projects'].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border transition ${
              activeFilter === cat 
                ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                : 'bg-white/40 dark:bg-slate-900/40 text-slate-650 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <div key={item.id} className="glass-card dark:glass-card-dark rounded-2xl border overflow-hidden flex flex-col">
            <div className="bg-slate-900 h-56 flex items-center justify-center text-slate-500 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-slate-950"></div>
              <span className="z-10 text-[10px] font-mono uppercase tracking-widest text-slate-400">Image: {item.title}</span>
            </div>
            <div className="p-4 border-t dark:border-slate-850">
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400">{item.category}</span>
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-1">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.info}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Gallery;
