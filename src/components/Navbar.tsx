import React, { useState } from 'react';
import { Phone, Briefcase, Cpu, Menu, X, Landmark, ShieldAlert, Award, FileSpreadsheet } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'services' | 'tracker' | 'admin' | 'contact';
  setView: (view: 'home' | 'services' | 'tracker' | 'admin' | 'contact') => void;
  onOpenQuickTracker: () => void;
}

export default function Navbar({ currentView, setView, onOpenQuickTracker }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: 'home' as const },
    { label: 'Our Services', view: 'services' as const },
    { label: 'Project Tracker', view: 'tracker' as const },
    { label: 'Admin Panel', view: 'admin' as const },
    { label: 'Contact Us', view: 'contact' as const },
  ];

  const handleNavClick = (view: 'home' | 'services' | 'tracker' | 'admin' | 'contact') => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <nav id="main-navbar" className="sticky top-0 z-50 bg-slate-900/95 text-slate-100 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0 flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="bg-gradient-to-tr from-amber-500 to-amber-600 p-2.5 rounded-lg shadow-inner flex items-center justify-center text-slate-950 font-bold">
              <Cpu className="h-6 w-6 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-amber-400 via-amber-200 to-slate-100 bg-clip-text text-transparent sm:text-xl">
                BEST COMPANY
              </span>
              <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase font-semibold">
                Bhopal Technical & Placement
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.view}
                id={`nav-link-${item.view}`}
                onClick={() => handleNavClick(item.view)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  currentView === item.view
                    ? 'text-amber-400 bg-slate-800/80 shadow-sm border-b border-amber-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Quick CTA and Call button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="nav-quick-tracker-btn"
              onClick={onOpenQuickTracker}
              className="px-4 py-2 text-xs font-semibold bg-slate-800 border border-slate-700 text-amber-400 rounded-md hover:bg-slate-700 transition cursor-pointer flex items-center space-x-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Quick Track</span>
            </button>
            
            <a
              id="nav-call-btn"
              href="tel:+919201911536"
              className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-sm transition-all shadow-md active:scale-95"
            >
              <Phone className="w-4 h-4 text-slate-950 animate-pulse" />
              <span>+91 9201911536</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <a
              href="tel:+919201911536"
              className="p-2 bg-amber-500 text-slate-950 rounded-lg shadow"
              title="Call Us Now"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-slate-950 border-t border-slate-800 animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.view}
                id={`mobile-nav-link-${item.view}`}
                onClick={() => handleNavClick(item.view)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-all ${
                  currentView === item.view
                    ? 'text-amber-400 bg-slate-900 border-l-4 border-amber-500'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-4 pb-2 border-t border-slate-800 px-4 flex flex-col space-y-3">
              <button
                id="mobile-quick-track-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuickTracker();
                }}
                className="w-full text-center px-4 py-2.5 bg-slate-900 border border-slate-800 text-amber-400 font-semibold rounded-md text-sm"
              >
                Track Project Progress
              </button>
              
              <a
                href="tel:+919201911536"
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold py-3 rounded-lg text-sm text-center"
              >
                <Phone className="w-4 h-4 text-slate-950" />
                <span>Call +91 9201911536</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
