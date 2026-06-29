import React from 'react';
import { Code, Shield, Briefcase, CreditCard, FileText, Users, Check, ArrowRight } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  key?: string;
  service: Service;
  onBookService: (service: Service) => void;
}

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Shield,
  Briefcase,
  CreditCard,
  FileText,
  Users
};

export default function ServiceCard({ service, onBookService }: ServiceCardProps) {
  const IconComponent = IconMap[service.icon] || Code;

  // Render badge colors based on text
  const getBadgeClass = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'popular':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'enterprise':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
      case 'govt approved':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
      case 'hot seller':
        return 'bg-rose-500/20 text-rose-400 border border-rose-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border border-slate-700';
    }
  };

  return (
    <div
      id={`service-card-${service.id}`}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-lg relative group overflow-hidden"
    >
      {/* Absolute background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/5 to-transparent rounded-bl-full pointer-events-none transition-all group-hover:from-amber-500/10"></div>
      
      <div>
        {/* Card Header */}
        <div className="flex justify-between items-start mb-5">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-amber-400 group-hover:text-amber-300 transition-colors">
            <IconComponent className="w-6 h-6" />
          </div>
          {service.badge && (
            <span className={`text-[10px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 rounded-full ${getBadgeClass(service.badge)}`}>
              {service.badge}
            </span>
          )}
        </div>

        {/* Name & Description */}
        <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
          {service.name}
        </h3>
        <p className="text-slate-400 text-xs leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Feature Checkmarks */}
        <div className="space-y-2.5 mb-8">
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Package Highlights:</p>
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-start space-x-2 text-slate-300 text-xs">
              <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer & Pricing */}
      <div className="border-t border-slate-850 pt-5 mt-auto">
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-xs text-slate-500 font-mono">One-time / Monthly fee</span>
          <div className="flex items-baseline">
            <span className="text-xs text-amber-500 font-bold mr-1">₹</span>
            <span className="text-2xl font-display font-extrabold text-white">
              {service.price.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <button
          id={`service-book-btn-${service.id}`}
          onClick={() => onBookService(service)}
          className="w-full py-3 px-4 bg-slate-950 border border-slate-800 text-slate-200 hover:text-slate-950 hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 font-bold rounded-xl text-sm transition-all shadow-inner hover:border-transparent flex items-center justify-center space-x-2 active:scale-[0.98] cursor-pointer"
        >
          <span>Subscribe & Order</span>
          <ArrowRight className="w-4 h-4 text-amber-500 group-hover:text-slate-950" />
        </button>
      </div>
    </div>
  );
}
