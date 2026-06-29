import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import CheckoutModal from './components/CheckoutModal';
import TrackingDashboard from './components/TrackingDashboard';
import AdminPanel from './components/AdminPanel';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
// @ts-ignore
import techSupportStaffImg from './assets/images/tech_support_staff_1782693626281.jpg';
// @ts-ignore
import callCenterOfficeImg from './assets/images/bhopal_call_center_office_1782694363437.jpg';
// @ts-ignore
import techControlRoomImg from './assets/images/bhopal_tech_control_room_1782694380700.jpg';

import { INITIAL_SERVICES, INITIAL_PROJECTS, INITIAL_TRANSACTIONS, INITIAL_INQUIRIES } from './data';
import { Project, Transaction, Inquiry, Service, SupportTicket, SupportMessage } from './types';
import { ShieldCheck, Phone, ChevronRight, Landmark, Briefcase, FileText, CheckCircle2, AlertCircle, Code, ArrowRight } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'home' | 'services' | 'tracker' | 'admin' | 'contact'>('home');
  const [activeStaffTab, setActiveStaffTab] = useState<'callcenter' | 'noc'>('callcenter');
  
  // Database State (persisted via localStorage)
  const [projects, setProjects] = useState<Project[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  
  // App operations states
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<Service | null>(null);
  const [quickTrackerOpen, setQuickTrackerOpen] = useState(false);
  const [quickTrackerId, setQuickTrackerId] = useState('');
  const [quickTrackerError, setQuickTrackerError] = useState('');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Initialize DB from localStorage or static seed data
  useEffect(() => {
    const savedProjects = localStorage.getItem('best_projects');
    const savedTransactions = localStorage.getItem('best_transactions');
    const savedInquiries = localStorage.getItem('best_inquiries');

    if (savedProjects) setProjects(JSON.parse(savedProjects));
    else {
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem('best_projects', JSON.stringify(INITIAL_PROJECTS));
    }

    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
    else {
      setTransactions(INITIAL_TRANSACTIONS);
      localStorage.setItem('best_transactions', JSON.stringify(INITIAL_TRANSACTIONS));
    }

    if (savedInquiries) setInquiries(JSON.parse(savedInquiries));
    else {
      setInquiries(INITIAL_INQUIRIES);
      localStorage.setItem('best_inquiries', JSON.stringify(INITIAL_INQUIRIES));
    }
  }, []);

  // Show dynamic notification toasts
  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  // 1. Handle Successful Checkout Booking
  const handlePaymentSuccess = (newTxn: Transaction, newProj: Project) => {
    const updatedTxns = [newTxn, ...transactions];
    const updatedProjs = [newProj, ...projects];

    setTransactions(updatedTxns);
    setProjects(updatedProjs);

    localStorage.setItem('best_transactions', JSON.stringify(updatedTxns));
    localStorage.setItem('best_projects', JSON.stringify(updatedProjs));

    // Instantly track this new project
    setSelectedProjectId(newProj.id);
    setView('tracker');
    triggerToast(`Congratulations! Project ${newProj.id} has been registered and activated.`);
  };

  // 2. Handle Project Progress Modifiers (from Admin Panel)
  const handleUpdateProject = (updatedProject: Project) => {
    const updatedProjs = projects.map(p => p.id === updatedProject.id ? updatedProject : p);
    setProjects(updatedProjs);
    localStorage.setItem('best_projects', JSON.stringify(updatedProjs));
    triggerToast(`Project ${updatedProject.id} configuration updated successfully.`);
  };

  // 3. Handle Inquiry Submissions (from Contact form)
  const handleRegisterInquiry = (inqData: Omit<Inquiry, 'id' | 'date' | 'status'>): string => {
    const newId = 'INQ-' + Math.floor(1000 + Math.random() * 9000);
    const newInq: Inquiry = {
      ...inqData,
      id: newId,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'new'
    };

    const updatedInqs = [newInq, ...inquiries];
    setInquiries(updatedInqs);
    localStorage.setItem('best_inquiries', JSON.stringify(updatedInqs));
    triggerToast(`Inquiry ${newId} registered. Our Bhopal specialist will follow up.`);
    return newId;
  };

  // 4. Update Inquiry State (from Admin Panel)
  const handleUpdateInquiryStatus = (inqId: string, status: Inquiry['status']) => {
    const updatedInqs = inquiries.map(i => i.id === inqId ? { ...i, status } : i);
    setInquiries(updatedInqs);
    localStorage.setItem('best_inquiries', JSON.stringify(updatedInqs));
    triggerToast(`Inquiry ${inqId} status updated to ${status}.`);
  };

  // 5. Send support message & Trigger mock auto-reply
  const handleSendMessage = (projectId: string, ticketId: string, text: string) => {
    const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const clientMessage: SupportMessage = {
      sender: 'client',
      text,
      date: dateStr
    };

    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    const updatedTickets = proj.supportTickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          messages: [...ticket.messages, clientMessage]
        };
      }
      return ticket;
    });

    const updatedProj = { ...proj, supportTickets: updatedTickets };
    const updatedProjs = projects.map(p => p.id === projectId ? updatedProj : p);
    setProjects(updatedProjs);
    localStorage.setItem('best_projects', JSON.stringify(updatedProjs));

    // Trigger highly interactive smart helpdesk reply after 1.5 seconds
    setTimeout(() => {
      const replyDateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
      const autoReplyText = `Dhanyawad inquiry bhejti rehne ke liye! Hamare BEST Company Bhopal branch ke technical support specialist aapki query (${ticketId}) ko review kar rahe hain. Hum aapse jald hi call (9201911536) ya chat par follow-up karenge.`;
      
      const adminMessage: SupportMessage = {
        sender: 'admin',
        text: autoReplyText,
        date: replyDateStr
      };

      const finalTickets = updatedProj.supportTickets.map(ticket => {
        if (ticket.id === ticketId) {
          return {
            ...ticket,
            messages: [...ticket.messages, adminMessage]
          };
        }
        return ticket;
      });

      const finalProj = { ...updatedProj, supportTickets: finalTickets };
      const finalProjs = projects.map(p => p.id === projectId ? finalProj : p);
      setProjects(finalProjs);
      localStorage.setItem('best_projects', JSON.stringify(finalProjs));
      triggerToast("New message received from BEST Support.");
    }, 1500);
  };

  // 6. Create Support Ticket
  const handleCreateTicket = (projectId: string, subject: string, initialMessage: string) => {
    const ticketId = 'TCK-' + Math.floor(100 + Math.random() * 900);
    const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newTicket: SupportTicket = {
      id: ticketId,
      subject,
      status: 'open',
      messages: [
        {
          sender: 'client',
          text: initialMessage,
          date: dateStr
        },
        {
          sender: 'admin',
          text: 'Hello! Welcome to BEST Bhopal Secure Helpdesk. We received your support request and registered ticket ID: ' + ticketId + '. Please hold on while our engineers review the operational logs.',
          date: dateStr
        }
      ]
    };

    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    const updatedProj: Project = {
      ...proj,
      supportTickets: [newTicket, ...proj.supportTickets]
    };

    const updatedProjs = projects.map(p => p.id === projectId ? updatedProj : p);
    setProjects(updatedProjs);
    localStorage.setItem('best_projects', JSON.stringify(updatedProjs));
    triggerToast(`Support ticket ${ticketId} created successfully.`);
  };

  // 7. Pay pending installments from tracker
  const handlePayInstallment = (projectId: string, paymentId: string, amount: number) => {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    // Open checkout modal automatically prefilled for installment billing!
    setSelectedServiceForBooking({
      id: `${paymentId}-payment`,
      name: `Installment Payment for Project ${projectId}`,
      category: proj.category,
      price: amount,
      description: `Pending stage billing reference invoice ${paymentId}`,
      features: [`Clears outstanding liability for ${proj.title}`],
      icon: 'CreditCard'
    });
  };

  // 8. Quick Tracker Lookup helper
  const handleSearchProject = (id: string) => {
    if (!id) {
      setSelectedProjectId(null);
      return;
    }
    const found = projects.find(p => p.id.toUpperCase() === id.toUpperCase());
    if (found) {
      setSelectedProjectId(found.id);
      setView('tracker');
      setQuickTrackerOpen(false);
      setQuickTrackerError('');
    } else {
      setQuickTrackerError('Project ID not found. Try BEST-101, BEST-102, or BEST-103.');
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950">
      
      {/* SUCCESS TOAST MESSAGE */}
      {successToast && (
        <div id="success-toast" className="fixed bottom-5 right-5 z-50 bg-slate-900 border-l-4 border-amber-500 text-slate-100 p-4 rounded-xl shadow-2xl max-w-sm flex items-start space-x-3 animate-bounce-subtle">
          <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-mono tracking-wider font-extrabold text-amber-400 uppercase">System Alert</p>
            <p className="text-xs text-slate-300 mt-1">{successToast}</p>
          </div>
        </div>
      )}

      {/* QUICK FLOATING TRACKER POPUP */}
      {quickTrackerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full shadow-2xl relative animate-in zoom-in-95 duration-150">
            <button onClick={() => setQuickTrackerOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Project Progress Tracker</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Enter your registered project tracking code to view milestones and bills instantly.</p>
            <form onSubmit={(e) => { e.preventDefault(); handleSearchProject(quickTrackerId); }} className="space-y-3 text-left">
              <input
                type="text"
                placeholder="BEST-101"
                value={quickTrackerId}
                onChange={(e) => { setQuickTrackerId(e.target.value); setQuickTrackerError(''); }}
                className="w-full text-center py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-amber-400 font-mono font-bold tracking-widest placeholder-slate-800 text-md focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              {quickTrackerError && <p className="text-red-400 text-[10px] font-mono">{quickTrackerError}</p>}
              <button type="submit" className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition uppercase">
                Track Live Progress
              </button>
            </form>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <Navbar
        currentView={view}
        setView={setView}
        onOpenQuickTracker={() => { setQuickTrackerOpen(true); setQuickTrackerId(''); setQuickTrackerError(''); }}
      />

      {/* CORE SCREENS DISPATCHER */}
      <main className="flex-grow">
        
        {/* VIEW 1: HOME PAGE */}
        {view === 'home' && (
          <div className="space-y-16">
            <Hero onSearchProject={handleSearchProject} setView={setView} />
            
            {/* Technical Support Staff Section */}
            <section id="tech-support-staff-showcase" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Image showcase */}
                <div className="lg:col-span-6 space-y-4">
                  {/* Tab Selector */}
                  <div className="flex bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 gap-2">
                    <button
                      onClick={() => setActiveStaffTab('callcenter')}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center space-x-1.5 ${
                        activeStaffTab === 'callcenter'
                          ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
                          : 'text-slate-400 hover:text-white hover:bg-slate-850'
                      }`}
                    >
                      <span>📞 Bhopal Call Center Desk</span>
                    </button>
                    <button
                      onClick={() => setActiveStaffTab('noc')}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center space-x-1.5 ${
                        activeStaffTab === 'noc'
                          ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
                          : 'text-slate-400 hover:text-white hover:bg-slate-850'
                      }`}
                    >
                      <span>🖥️ Technical NOC Control Room</span>
                    </button>
                  </div>

                  {/* Active Photo Frame */}
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                    <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
                      {activeStaffTab === 'callcenter' ? (
                        <div className="animate-in zoom-in-95 duration-200">
                          <img 
                            src={callCenterOfficeImg} 
                            alt="BEST Company Bhopal Call Center Operations" 
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-cover transform hover:scale-[1.01] transition duration-500 max-h-[380px]"
                          />
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5 pt-16">
                            <p className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-extrabold">24/7 CALL RESOLUTION DESK</p>
                            <h4 className="text-white font-bold text-md mt-1">BEST Company Bhopal Call Center</h4>
                          </div>
                        </div>
                      ) : (
                        <div className="animate-in zoom-in-95 duration-200">
                          <img 
                            src={techControlRoomImg} 
                            alt="BEST Company Bhopal NOC Tech Operations Room" 
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-cover transform hover:scale-[1.01] transition duration-500 max-h-[380px]"
                          />
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5 pt-16">
                            <p className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-extrabold">IT NOC SERVICES CONTROL CENTER</p>
                            <h4 className="text-white font-bold text-md mt-1">BEST Company Bhopal Core NOC Operations</h4>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tiny Previews Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button 
                      onClick={() => setActiveStaffTab('callcenter')}
                      className={`relative rounded-xl overflow-hidden border text-left transition ${
                        activeStaffTab === 'callcenter' ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={callCenterOfficeImg} className="w-full h-12 object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center">
                        <span className="text-[9px] font-mono font-bold text-white uppercase px-1.5 py-0.5 bg-slate-950/80 rounded">Call Center Preview</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => setActiveStaffTab('noc')}
                      className={`relative rounded-xl overflow-hidden border text-left transition ${
                        activeStaffTab === 'noc' ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={techControlRoomImg} className="w-full h-12 object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center">
                        <span className="text-[9px] font-mono font-bold text-white uppercase px-1.5 py-0.5 bg-slate-950/80 rounded">Tech NOC Preview</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Info Text */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-mono uppercase font-bold">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                    <span>Google Technical Support Partner</span>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-tight">
                    Bhopal ke best support specialists jo aapke systems ko rakhein hamesha online!
                  </h2>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    BEST Company Bhopal ki certified engineering team hamesha taiyar hai aapke corporate apps, IT portals, SBI/PNB banking CSP operations, aur Government Tendering software ko uninterrupted chalane ke liye. Hum local MP Nagar offices se 24/7 client coordination aur robust monitoring server support pradan karte hain.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="flex items-center space-x-2.5 text-xs text-slate-300">
                      <div className="bg-emerald-500/15 p-1 rounded text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span>Instant Tickets Resolution</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-xs text-slate-300">
                      <div className="bg-emerald-500/15 p-1 rounded text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span>24/7 Bhopal Helpdesk</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-xs text-slate-300">
                      <div className="bg-emerald-500/15 p-1 rounded text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span>ISO 9001:2015 Standards</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-xs text-slate-300">
                      <div className="bg-emerald-500/15 p-1 rounded text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span>Dedicated Account Managers</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-3">
                    <button 
                      onClick={() => setView('tracker')}
                      className="px-5 py-3 bg-slate-900 border border-slate-800 text-amber-400 hover:text-amber-300 hover:bg-slate-850 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>APNA PROJECT TRACK KAREIN</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <a 
                      href="tel:+919201911536"
                      className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition text-center flex items-center justify-center space-x-1.5"
                    >
                      <Phone className="w-4 h-4" />
                      <span>DIRECT SUPPORT CALL</span>
                    </a>
                  </div>
                </div>

              </div>
            </section>

            {/* Feature verticals introduction */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">Our Consultancy Verticals</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-2">
                  BEST Company Bhopal is a comprehensive, multi-module business solutions provider. Hum niche diye gaye sectors mein quality support provide karte hain.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex items-start space-x-4">
                  <div className="bg-amber-500/15 p-3 rounded-xl border border-amber-500/20 text-amber-400"><Briefcase className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-md font-bold text-white font-sans">Job Placement Assistance</h3>
                    <p className="text-slate-450 text-xs mt-1.5 leading-relaxed">Assured interviews in top MNCs, technical grooming, and professional ATS resume development workshops.</p>
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex items-start space-x-4">
                  <div className="bg-amber-500/15 p-3 rounded-xl border border-amber-500/20 text-amber-400"><Code className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-md font-bold text-white font-sans">IT Support & Custom Dev</h3>
                    <p className="text-slate-455 text-xs mt-1.5 leading-relaxed">Full-stack web portals, responsive corporate software, network audits, and premium AMC troubleshooting retainers.</p>
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex items-start space-x-4">
                  <div className="bg-amber-500/15 p-3 rounded-xl border border-amber-500/20 text-amber-400"><Landmark className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-md font-bold text-white font-sans">Kiosk Banking & CSP Setup</h3>
                    <p className="text-slate-460 text-xs mt-1.5 leading-relaxed">SBI, PNB or Baroda authorized customer service point code activation, biometric machinery, and portals setup.</p>
                  </div>
                </div>
              </div>
              
              <div className="text-center mt-10">
                <button
                  id="home-learn-more-btn"
                  onClick={() => setView('services')}
                  className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 border-b border-amber-500/50 pb-0.5 cursor-pointer"
                >
                  <span>SABHI PACKAGES AUR RATES DEKHEIN</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: PRODUCT BROWSING & PRICING */}
        {view === 'services' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                Premium Packages Index
              </span>
              <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-4">Corporate Services & Pricing Models</h1>
              <p className="text-sm text-slate-400 mt-2">
                Niche diye gaye packages ko browse karein aur direct order submit karein. Safe bank integration se instant registration aur Project Tracking ID receive karein.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INITIAL_SERVICES.map((srv) => (
                <ServiceCard
                  key={srv.id}
                  service={srv}
                  onBookService={(selectedSrv) => setSelectedServiceForBooking(selectedSrv)}
                />
              ))}
            </div>
          </section>
        )}

        {/* VIEW 3: PROJECT PROGRESS TRACKER DASHBOARD */}
        {view === 'tracker' && (
          <TrackingDashboard
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSearchProject={(id) => setSelectedProjectId(id)}
            onSendMessage={handleSendMessage}
            onCreateTicket={handleCreateTicket}
            onPayInstallment={handlePayInstallment}
          />
        )}

        {/* VIEW 4: OPERATIONS ADMIN PANEL */}
        {view === 'admin' && (
          <AdminPanel
            projects={projects}
            transactions={transactions}
            inquiries={inquiries}
            onUpdateProject={handleUpdateProject}
            onUpdateInquiryStatus={handleUpdateInquiryStatus}
          />
        )}

        {/* VIEW 5: FAQ & DIRECT CONTACT INQUIRIES */}
        {view === 'contact' && (
          <ContactUs onSubmitInquiry={handleRegisterInquiry} />
        )}

      </main>

      {/* FOOTER */}
      <Footer setView={setView} />

      {/* SECURE CHECKOUT MODAL WINDOW */}
      {selectedServiceForBooking && (
        <CheckoutModal
          service={selectedServiceForBooking}
          onClose={() => setSelectedServiceForBooking(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
}
