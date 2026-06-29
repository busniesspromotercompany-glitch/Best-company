import React, { useState } from 'react';
import { Search, Briefcase, Code, CreditCard, FileText, Users, ArrowRight, ShieldCheck, Award } from 'lucide-react';

interface HeroProps {
  onSearchProject: (projectId: string) => void;
  setView: (view: 'home' | 'services' | 'tracker' | 'admin' | 'contact') => void;
}

export default function Hero({ onSearchProject, setView }: HeroProps) {
  const [searchId, setSearchId] = useState('');
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setError('Please enter a Project ID.');
      return;
    }
    setError('');
    onSearchProject(searchId.trim().toUpperCase());
  };

  const handleQuickDemoId = (id: string) => {
    setSearchId(id);
    onSearchProject(id);
  };

  return (
    <div id="hero-section" className="relative bg-slate-950 overflow-hidden pt-12 pb-20 border-b border-slate-900">
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 text-amber-400 px-4 py-1.5 rounded-full text-xs font-mono mb-8 uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>Govt. Approved & ISO Certified Corporate Partner</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-none mb-6">
            Business Employment in Service of
            <span className="block bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 bg-clip-text text-transparent mt-2">
              Technical Company Bhopal
            </span>
          </h1>

          {/* Subtitle / Hinglish context */}
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 font-sans leading-relaxed">
            Central India's leading consultancy firm providing elite <strong>Job Placement</strong>, 
            cutting-edge <strong>IT Development</strong>, <strong>IT Support</strong>, 
            certified <strong>Kiosk Banking</strong>, professional <strong>Government Tendering</strong>, 
            and verified <strong>Manpower Supply</strong> solutions.
          </p>

          {/* Call to Action and Search Container */}
          <div className="bg-slate-900/80 p-5 sm:p-6 rounded-2xl border border-slate-800 shadow-2xl max-w-2xl mx-auto mb-12 backdrop-blur">
            <h3 className="text-sm font-semibold text-slate-200 mb-3 text-left flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Client Portal: Track Your Project Progress in Real-Time</span>
            </h3>
            
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="text"
                  id="hero-project-search-input"
                  placeholder="Enter Project Tracking ID (e.g., BEST-101)"
                  value={searchId}
                  onChange={(e) => {
                    setSearchId(e.target.value);
                    if (error) setError('');
                  }}
                  className="block w-full pl-10 pr-3 py-3.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 text-sm font-mono"
                />
              </div>
              <button
                type="submit"
                id="hero-track-submit-btn"
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-sm transition-all shadow duration-200 flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
              >
                <span>Track Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {error && <p className="text-red-400 text-xs mt-2 text-left font-mono">{error}</p>}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400 text-left pt-3 border-t border-slate-800/60">
              <span className="font-mono text-[10px] uppercase text-slate-500 font-semibold">Demo IDs:</span>
              <button
                type="button"
                id="quick-demo-btn-101"
                onClick={() => handleQuickDemoId('BEST-101')}
                className="px-2.5 py-1 bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 rounded font-mono transition cursor-pointer"
              >
                BEST-101 (IT ERP)
              </button>
              <button
                type="button"
                id="quick-demo-btn-102"
                onClick={() => handleQuickDemoId('BEST-102')}
                className="px-2.5 py-1 bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 rounded font-mono transition cursor-pointer"
              >
                BEST-102 (Kiosk CSP)
              </button>
              <button
                type="button"
                id="quick-demo-btn-103"
                onClick={() => handleQuickDemoId('BEST-103')}
                className="px-2.5 py-1 bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 rounded font-mono transition cursor-pointer"
              >
                BEST-103 (Tenders)
              </button>
            </div>
          </div>

          {/* Quick Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-explore-services-btn"
              onClick={() => setView('services')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 text-slate-100 hover:bg-slate-850 hover:text-white rounded-xl text-base font-semibold transition cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Explore Services & Pricing</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
            <a
              id="hero-call-now-btn"
              href="tel:+919201911536"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 font-bold rounded-xl text-base text-center transition shadow-lg flex items-center justify-center space-x-2 animate-bounce-subtle"
            >
              <Users className="w-5 h-5 text-slate-950" />
              <span>Consultation Call Now</span>
            </a>
          </div>
        </div>

        {/* Dynamic statistics section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto border-t border-slate-900 pt-16">
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 text-center backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-extrabold text-amber-400">10+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-2 font-mono">Years of Excellence</p>
          </div>
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 text-center backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-extrabold text-amber-400">150+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-2 font-mono">IT Solutions Delivered</p>
          </div>
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 text-center backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-extrabold text-amber-400">5000+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-2 font-mono">Job Placements</p>
          </div>
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 text-center backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-extrabold text-amber-400">200+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-2 font-mono">CSP Kiosk Centers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
