import React from 'react';
import { Phone, Mail, MapPin, Award, CheckCircle } from 'lucide-react';

interface FooterProps {
  setView: (view: 'home' | 'services' | 'tracker' | 'admin' | 'contact') => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top sector */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-slate-900 pb-10">
          
          {/* Col 1: Brand description */}
          <div className="space-y-4 md:col-span-1.5">
            <div className="flex items-center space-x-2">
              <div className="bg-amber-500 p-1.5 rounded text-slate-950 font-extrabold text-xs">BEST</div>
              <span className="font-display font-extrabold text-white text-md tracking-tight uppercase">BEST Company Bhopal</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Business Employment in Service of Technical Company Bhopal. ISO 9001:2015 certified consulting agency specialized in tech development, manpower staffing, CSP Kiosk, and State tenders.
            </p>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-emerald-500 bg-slate-900 border border-slate-800/80 px-3 py-1 rounded-full w-max">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Government Approved Contractor</span>
            </div>
          </div>

          {/* Col 2: Services listings */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase font-mono tracking-wider mb-4">Core Deliverables</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setView('services')} className="hover:text-amber-400 transition cursor-pointer text-left">
                  IT Portal & App Development
                </button>
              </li>
              <li>
                <button onClick={() => setView('services')} className="hover:text-amber-400 transition cursor-pointer text-left">
                  Corporate Manpower Staffing
                </button>
              </li>
              <li>
                <button onClick={() => setView('services')} className="hover:text-amber-400 transition cursor-pointer text-left">
                  Kiosk Banking CSP Setup
                </button>
              </li>
              <li>
                <button onClick={() => setView('services')} className="hover:text-amber-400 transition cursor-pointer text-left">
                  Government Tender Tendering
                </button>
              </li>
              <li>
                <button onClick={() => setView('services')} className="hover:text-amber-400 transition cursor-pointer text-left">
                  Executive IT Support Services
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase font-mono tracking-wider mb-4">Operations Portal</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setView('home')} className="hover:text-amber-400 transition cursor-pointer">
                  Corporate Home
                </button>
              </li>
              <li>
                <button onClick={() => setView('tracker')} className="hover:text-amber-400 transition cursor-pointer">
                  Client Project Progress
                </button>
              </li>
              <li>
                <button onClick={() => setView('admin')} className="hover:text-amber-400 transition cursor-pointer">
                  Operations Console (Admin)
                </button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-amber-400 transition cursor-pointer">
                  Submit Inquiry Sheet
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Operations Address */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase font-mono tracking-wider mb-4">Direct Contact</h4>
            <div className="flex items-start space-x-2.5 text-xs">
              <MapPin className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
              <span className="text-slate-500 leading-relaxed">
                MP Nagar Zone-II, Near Board Office Square, Bhopal, MP - 462011, India
              </span>
            </div>
            
            <div className="pt-2">
              <p className="text-[10px] font-mono uppercase text-slate-500 font-bold">Inquiries & Consulting Line:</p>
              <a href="tel:+919201911536" className="text-white hover:text-amber-400 font-extrabold text-sm font-mono flex items-center space-x-1.5 mt-1">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+91 9201911536</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
          <div>
            <p>© 2026 Business Employment in Service of Technical Company Bhopal. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-700 mt-1">CIN: U72900MP2026PTC049281 | Certified ISO 9001:2015 Firm</p>
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Bhopal Hub</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
