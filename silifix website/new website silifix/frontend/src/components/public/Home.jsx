import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Truck, Users, ArrowRight, CheckCircle } from 'lucide-react';

function Home() {
  return (
    <div className="relative overflow-hidden">
      
      {/* Background Graphic Blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full blur-[128px] opacity-20 dark:opacity-10 animate-pulse-slow"></div>
      <div className="absolute top-80 right-10 w-80 h-80 bg-cyan-400 rounded-full blur-[128px] opacity-20 dark:opacity-10 animate-pulse-slow"></div>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 mb-6 border border-blue-500/20">
          <Sparkles size={12} className="mr-1.5" /> Next-Generation Construction Adhesives
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl leading-tight">
          High-Performance{' '}
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-transparent">
            Silicone Sealants & PU Foams
          </span>
          {' '}for Industry & Construction
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Silifix offers premium bonding solutions engineered to withstand extreme temperatures, moisture, and joint expansion. Maximize durability with our certified sealant range.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="/quote" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 group">
            Request Quote <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/products" className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 dark:border-slate-700 text-base font-semibold rounded-xl text-slate-700 dark:text-slate-200 bg-white/40 dark:bg-slate-900/40 hover:bg-white/60 dark:hover:bg-slate-900/60 backdrop-blur transition">
            Explore Products
          </Link>
        </div>

        {/* Dynamic Product Showcase Mockup */}
        <div className="mt-16 w-full max-w-5xl glass-panel dark:glass-panel-dark rounded-2xl p-4 shadow-2xl border border-slate-200/50 dark:border-slate-800/50">
          <div className="bg-slate-950 rounded-xl overflow-hidden aspect-[16/9] flex items-center justify-center text-slate-500 relative">
            {/* Visual Design simulating a professional manufacturing display */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950/20 to-slate-950"></div>
            <div className="z-10 text-center px-6">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Silifix Premium Line</span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-4">Precision-Engineered Sealant Solutions</h3>
              <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-6">Designed to seal, bond, and insulate under any climatic constraints.</p>
              <div className="flex justify-center space-x-8 text-xs font-semibold text-slate-300">
                <span className="flex items-center"><CheckCircle size={14} className="text-blue-500 mr-1.5" /> ISO 9001:2015 Certified</span>
                <span className="flex items-center"><CheckCircle size={14} className="text-blue-500 mr-1.5" /> Weather Proof</span>
                <span className="flex items-center"><CheckCircle size={14} className="text-blue-500 mr-1.5" /> Non-Shrinking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-100 dark:bg-slate-900/40 py-12 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">15+</p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Product Lines</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">5M+</p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Cartridges Sold</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">1500+</p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Dealers Network</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">100%</p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">Quality Assurance</p>
          </div>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Engineered for Structural Integrity</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Our chemical formulations deliver industrial-grade adhesive bonds that endure the test of time, weather, and motion.</p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border flex flex-col items-start">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/80 rounded-xl text-blue-600 dark:text-blue-400 mb-6">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Severe Weather Resistance</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Resistant to UV radiation, thermal expansion, extreme cold, heavy rainfall, and ozone exposure. Perfect for outdoor glazing, facade cladding, and roofing.</p>
          </div>

          <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border flex flex-col items-start">
            <div className="p-3 bg-cyan-100 dark:bg-cyan-950/80 rounded-xl text-cyan-600 dark:text-cyan-400 mb-6">
              <Sparkles size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">High Joint Flexibility</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Offers ±25% joint movement capability. Absorbs building vibrations, settles, and handles expansion/contraction cycles without cracking or peeling.</p>
          </div>

          <div className="glass-card dark:glass-card-dark p-8 rounded-2xl border flex flex-col items-start">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-950/80 rounded-xl text-indigo-600 dark:text-indigo-400 mb-6">
              <Truck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Zero-Shrink Formulations</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Formulated with premium synthetic polymers. Dries without shrinking, sagging, or leaving gaps. Assures complete water-tight and airtight seals.</p>
          </div>
        </div>
      </section>

      {/* Quick Lead Teaser */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Partner with Silifix Today</h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8 text-sm sm:text-base">Whether you are a project developer, construction contractor, or retail supplier, we provide commercial-grade adhesives at wholesale rates.</p>
          <div className="flex justify-center space-x-4">
            <Link to="/inquiry" className="px-6 py-3 rounded-xl font-bold text-blue-700 bg-white hover:bg-slate-100 transition shadow-lg">Submit Sales Inquiry</Link>
            <Link to="/contact" className="px-6 py-3 rounded-xl font-semibold border border-white/30 hover:bg-white/10 transition">Talk to an Expert</Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
