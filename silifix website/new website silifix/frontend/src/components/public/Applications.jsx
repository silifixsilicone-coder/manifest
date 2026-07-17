import React from 'react';
import { Wind, Building, Droplet, LayoutGrid, Hammer, ShieldCheck } from 'lucide-react';

function Applications() {
  const list = [
    { title: 'Structural Facade Glazing', icon: <Building size={24} />, desc: 'Sealing external joints between curtain wall glass modules and metal support frames. Resistant to heavy wind shear and solar radiation.' },
    { title: 'Sanitary Sealing & Plumbing', icon: <Droplet size={24} />, desc: 'Anti-fungal, mold-resistant silicone sealant formulation designed specifically for high-moisture zones like kitchens, showers, and plumbing fittings.' },
    { title: 'Expansion Joints in Concrete', icon: <Wind size={24} />, desc: 'Highly flexible, weather-resilient sealants for sealing horizontal concrete roads, airport runways, and architectural expansion joints.' },
    { title: 'Door & Window Frame Fitting', icon: <Hammer size={24} />, desc: 'Utilizing high-expansion polyurethane foams to fill structural cavities, insulate thermal zones, and lock wood/uPVC frames securely.' },
    { title: 'Wood & Stone Adhesion', icon: <LayoutGrid size={24} />, desc: 'High-strength construction grab adhesives to quickly secure decorative MDF panels, stone tiles, cladding elements, and plywood fixtures.' },
    { title: 'Infrastructure Concrete Additives', icon: <ShieldCheck size={24} />, desc: 'Applying chemical formulations to increase water tightness, reduce porosity, and prevent reinforcing bar corrosion in heavy infrastructure projects.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight">Diverse Sealant Applications</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">From commercial skyscraper glazing to residential kitchen waterproofing, Silifix products are formulated to excel in critical environments.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {list.map((item, idx) => (
          <div key={idx} className="glass-card dark:glass-card-dark p-8 rounded-2xl border flex flex-col items-start transition-all">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 rounded-xl mb-6">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold mb-3">{item.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Applications;
