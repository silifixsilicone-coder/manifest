import React from 'react';
import { Award, Compass, Eye, ShieldCheck } from 'lucide-react';

function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight">About Silifix Chemicals</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Formulating reliability since 2011. Silifix is a pioneer in developing silicone sealants, polyurethane expanding foams, and construction adhesive solutions.</p>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Manufacturing Heritage</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
            At Silifix, our state-of-the-art automated production facility employs German mixer systems and computer-guided filling lines. We manufacture premium-grade sealant cartridges and PU foam canisters that undergo stringent batch-testing in our advanced QA labs.
          </p>
          <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            We source high-purity silicon polymers and polyurethane polymers to ensure our chemical mixtures achieve superior tensile strength, weathering resilience, and excellent adhesion to glass, aluminum, concrete, and uPVC.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="text-blue-500" size={20} />
              <span className="text-sm font-semibold">ISO 9001:2015 Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="text-blue-500" size={20} />
              <span className="text-sm font-semibold">Eco-Friendly Low VOC</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 rounded-2xl h-80 flex items-center justify-center text-slate-500 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-slate-950"></div>
          <span className="z-10 text-xs font-mono uppercase tracking-widest text-slate-400">Automated Plant Facility</span>
        </div>
      </div>

      {/* Vision, Mission, Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border text-center flex flex-col items-center">
          <div className="p-3 bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 rounded-xl mb-4">
            <Eye size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Our Vision</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">To be the global benchmark for high-performance structural adhesives and sealant technologies, enabling sustainable infrastructure developments.</p>
        </div>

        <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border text-center flex flex-col items-center">
          <div className="p-3 bg-cyan-100 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400 rounded-xl mb-4">
            <Compass size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Our Mission</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">To engineer innovative, cost-effective, and environmentally safe construction chemicals, backstopped by world-class client distribution networks.</p>
        </div>

        <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border text-center flex flex-col items-center">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 rounded-xl mb-4">
            <Award size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Our Values</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Precision, safety compliance, environmental responsibility, client transparency, and ongoing chemical research and development.</p>
        </div>
      </div>

    </div>
  );
}

export default About;
