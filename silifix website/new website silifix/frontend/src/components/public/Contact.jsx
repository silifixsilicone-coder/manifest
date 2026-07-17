import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight">Contact Us</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Have questions about our adhesive specifications, bulk supply pricing, or dealer program? Reach out to our technical support team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Details */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-6">Corporate Office & Plant</h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">Our sales coordinators and logistics teams are available Monday through Saturday. Fill out the website inquiry form for quick response within 4 hours.</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 rounded-xl">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Main Office & Plant Address</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Plot No. 89/B, MIDC Industrial Area, Phase II,<br />Andheri East, Mumbai, Maharashtra, India - 400059</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-cyan-100 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400 rounded-xl">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Call Sales & Support</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Domestic: +91 22 2847 9900 / 2847 9901<br />Toll-Free Helpline: 1800 210 9900 (India Only)</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Email Coordinates</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">General Inquiries: info@silifixsilicone.com<br />Bulk Orders & Dealership: sales@silifixsilicone.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-xl">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Operating Business Hours</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Monday - Saturday: 09:30 AM to 06:30 PM (IST)<br />Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Mockup */}
        <div className="bg-slate-900 rounded-2xl flex flex-col justify-between p-6 text-slate-400 relative overflow-hidden h-96 shadow-xl border dark:border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-slate-900 to-slate-950"></div>
          <div className="z-10 flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Interactive Location Map</span>
            <span className="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded text-white">MIDC Mumbai</span>
          </div>
          <div className="z-10 text-center py-10">
            <MapPin size={48} className="text-blue-500 mx-auto animate-bounce mb-2" />
            <h4 className="text-white font-bold text-base">Silifix Chemicals India Pvt. Ltd.</h4>
            <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Plot No. 89/B, MIDC Industrial Area, Phase II, Andheri East, Mumbai</p>
          </div>
          <div className="z-10 border-t border-white/10 pt-4 text-xs flex justify-between items-center">
            <span>Lat: 19.1190° N, Lon: 72.8764° E</span>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-blue-400 font-bold hover:underline">Get Directions</a>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Contact;
