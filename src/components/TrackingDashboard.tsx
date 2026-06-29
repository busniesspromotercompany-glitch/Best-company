import React, { useState } from 'react';
import { Search, Calendar, DollarSign, MessageSquare, Send, CheckCircle2, Circle, Clock, Loader2, Sparkles, AlertCircle, FileText, ArrowRight, UserCheck, CheckSquare, Plus } from 'lucide-react';
import { Project, Service, SupportTicket, SupportMessage } from '../types';

interface TrackingDashboardProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSearchProject: (id: string) => void;
  onSendMessage: (projectId: string, ticketId: string, text: string) => void;
  onCreateTicket: (projectId: string, subject: string, initialMessage: string) => void;
  onPayInstallment: (projectId: string, paymentId: string, amount: number) => void;
}

export default function TrackingDashboard({
  projects,
  selectedProjectId,
  onSearchProject,
  onSendMessage,
  onCreateTicket,
  onPayInstallment
}: TrackingDashboardProps) {
  const [searchVal, setSearchVal] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Ticket Form state
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [replyText, setReplyText] = useState('');

  // Active chat state
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);

  // Search Submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) {
      setErrorMsg('Please enter a valid Project ID.');
      return;
    }
    const found = projects.find(p => p.id.toUpperCase() === searchVal.trim().toUpperCase());
    if (!found) {
      setErrorMsg('Project ID not found. Try BEST-101, BEST-102, or BEST-103.');
      return;
    }
    setErrorMsg('');
    onSearchProject(searchVal.trim().toUpperCase());
  };

  const project = projects.find(p => p.id === selectedProjectId);

  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !ticketSubject.trim() || !ticketMessage.trim()) return;
    onCreateTicket(project.id, ticketSubject.trim(), ticketMessage.trim());
    setTicketSubject('');
    setTicketMessage('');
    setShowNewTicketModal(false);
  };

  const handleSendChatReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !activeTicketId || !replyText.trim()) return;
    onSendMessage(project.id, activeTicketId, replyText.trim());
    setReplyText('');
  };

  // Helper to resolve badge styles
  const getStatusBadgeClass = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
      case 'active':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
      case 'on_hold':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'pending':
        return 'bg-purple-500/20 text-purple-400 border border-purple-500/30';
      default:
        return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <div id="tracking-dashboard-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen text-slate-100">
      
      {/* 1. LOOKUP SCREEN (If no project selected) */}
      {!project ? (
        <div className="max-w-xl mx-auto text-center py-16">
          <div className="inline-flex bg-slate-900 border border-slate-800 p-4 rounded-3xl text-amber-400 mb-6 shadow-inner">
            <Clock className="w-12 h-12 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          
          <h2 className="text-3xl font-display font-bold text-white mb-3">Live Project & Order Tracking</h2>
          <p className="text-sm text-slate-300 mb-8 max-w-sm mx-auto">
            Consultancy project delivery, job placements, kiosk CSP setup, and PWD/govt bidding status updates are synchronized in real-time.
          </p>

          <form onSubmit={handleSearchSubmit} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-4 text-left">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1.5">Enter Your Project/Order ID</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. BEST-101"
                  value={searchVal}
                  onChange={(e) => {
                    setSearchVal(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full pl-4 pr-12 py-3 bg-slate-950 border border-slate-850 rounded-xl text-amber-400 font-mono font-semibold placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                />
                <button
                  type="submit"
                  id="search-id-submit-btn"
                  className="absolute right-1.5 top-1.5 bottom-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-4 rounded-lg font-bold text-xs hover:from-amber-400 hover:to-amber-500 transition cursor-pointer"
                >
                  Track
                </button>
              </div>
              {errorMsg && <p className="text-red-400 text-xs font-mono mt-2">{errorMsg}</p>}
            </div>

            <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-2">
              <p className="font-mono text-[9px] uppercase font-bold text-slate-500">Frequently Tracked Sample Projects:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => { setSearchVal('BEST-101'); onSearchProject('BEST-101'); }}
                  className="p-2 bg-slate-950 border border-slate-850 rounded-lg hover:border-amber-500/50 text-left transition text-[11px] hover:text-white cursor-pointer"
                >
                  <p className="font-mono text-amber-400 font-bold">BEST-101</p>
                  <p className="text-slate-500 truncate">Enterprise Portal</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setSearchVal('BEST-102'); onSearchProject('BEST-102'); }}
                  className="p-2 bg-slate-950 border border-slate-850 rounded-lg hover:border-amber-500/50 text-left transition text-[11px] hover:text-white cursor-pointer"
                >
                  <p className="font-mono text-amber-400 font-bold">BEST-102</p>
                  <p className="text-slate-500 truncate">Kiosk SBI CSP</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setSearchVal('BEST-103'); onSearchProject('BEST-103'); }}
                  className="p-2 bg-slate-950 border border-slate-850 rounded-lg hover:border-amber-500/50 text-left transition text-[11px] hover:text-white cursor-pointer"
                >
                  <p className="font-mono text-amber-400 font-bold">BEST-103</p>
                  <p className="text-slate-500 truncate">MP PWD Bid</p>
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : (
        
        // 2. MAIN ACTIVE PROJECT TRACKER VIEW
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Tracker Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <span className="text-xs font-mono font-extrabold bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full uppercase">
                  {project.category.toUpperCase()} PROJECT
                </span>
                <span className="font-mono text-slate-500 text-sm">ID: {project.id}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">{project.title}</h1>
              {project.companyName && (
                <p className="text-sm text-slate-400 mt-1">Registrant: <strong className="text-slate-200">{project.companyName}</strong> ({project.clientName})</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className={`text-xs px-3 py-1.5 rounded-full font-mono font-bold uppercase tracking-wider ${getStatusBadgeClass(project.status)}`}>
                ● {project.status.replace('_', ' ')}
              </span>

              <button
                id="tracker-change-id-btn"
                onClick={() => onSearchProject('')}
                className="px-4 py-2 bg-slate-950 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl text-xs font-semibold font-mono transition cursor-pointer"
              >
                Track Another ID
              </button>
            </div>
          </div>

          {/* Grid Layout: Column 1 = Progress Gauge & Timeline, Column 2 = Tasks & Support */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* COLUMN 1 & 2: Analytics, Timeline & Milestones */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Progress Gauges & Custom Real-Time SVG Chart */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>

                {/* Circular Gauge */}
                <div className="flex flex-col items-center justify-center text-center p-3 border-b md:border-b-0 md:border-r border-slate-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-4">Implementation Progress</p>
                  
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* SVG Circular Track */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        stroke="#1e293b"
                        strokeWidth="10"
                        fill="transparent"
                      />
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        stroke="url(#gradient-amber)"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - project.progress / 100)}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="gradient-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-display font-extrabold text-white">{project.progress}%</span>
                      <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-bold uppercase">LIVE STATUS</span>
                    </div>
                  </div>
                </div>

                {/* Date & Core Metrics details */}
                <div className="flex flex-col justify-center space-y-4 md:col-span-2 md:pl-4">
                  <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span>Real-Time Operation Analytics</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                      <p className="text-slate-500 font-mono text-[9px] uppercase font-bold">Start Date</p>
                      <p className="text-slate-200 font-semibold mt-0.5">{project.startDate}</p>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                      <p className="text-slate-500 font-mono text-[9px] uppercase font-bold">Est. Handover</p>
                      <p className="text-slate-200 font-semibold mt-0.5">{project.estimatedCompletion}</p>
                    </div>
                  </div>

                  {/* Real-time custom SVG Area Chart showing project velocity */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 mt-2">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Burndown & Work Velocity</span>
                      <span className="text-[9px] font-mono text-amber-400 font-bold">Updated Just Now</span>
                    </div>
                    
                    {/* SVG Line / Area Graph */}
                    <div className="h-24 w-full">
                      <svg viewBox="0 0 300 100" className="w-full h-full">
                        {/* Grids */}
                        <line x1="10" y1="10" x2="290" y2="10" stroke="#1e293b" strokeDasharray="3,3" />
                        <line x1="10" y1="50" x2="290" y2="50" stroke="#1e293b" strokeDasharray="3,3" />
                        <line x1="10" y1="90" x2="290" y2="90" stroke="#1e293b" strokeDasharray="3,3" />
                        
                        {/* Shading Area */}
                        <path
                          d={`M 10 90 L 10 80 L 80 70 L 150 55 L 220 30 L 290 ${90 - (project.progress * 0.8)} L 290 90 Z`}
                          fill="url(#chart-grad)"
                          opacity="0.15"
                        />
                        
                        {/* Main Trend Line */}
                        <path
                          d={`M 10 80 Q 80 70 150 55 T 220 30 T 290 ${90 - (project.progress * 0.8)}`}
                          fill="none"
                          stroke="#d97706"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />

                        {/* Anchor points */}
                        <circle cx="10" cy="80" r="3" fill="#ffffff" />
                        <circle cx="80" cy="70" r="3" fill="#ffffff" />
                        <circle cx="150" cy="55" r="3" fill="#ffffff" />
                        <circle cx="220" cy="30" r="3" fill="#ffffff" />
                        <circle cx="290" cy={90 - (project.progress * 0.8)} r="4" fill="#f59e0b" className="animate-ping" />
                        <circle cx="290" cy={90 - (project.progress * 0.8)} r="3.5" fill="#f59e0b" />

                        {/* Chart Gradients */}
                        <defs>
                          <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#d97706" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1 uppercase">
                      <span>Wk 1</span>
                      <span>Wk 2</span>
                      <span>Wk 3</span>
                      <span>Wk 4</span>
                      <span>Active Delivery Phase</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Milestones timeline Gantt-style */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
                <h3 className="text-base font-bold text-white mb-6 uppercase tracking-wider font-mono">
                  Milestone Roadmap & Progress
                </h3>

                <div className="space-y-6 relative pl-6 border-l-2 border-slate-800">
                  {project.milestones.map((milestone, idx) => (
                    <div key={idx} className="relative group">
                      {/* Timeline Node Symbol */}
                      <span className="absolute -left-[33px] top-1 bg-slate-900 p-1 rounded-full z-10 transition">
                        {milestone.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-600 group-hover:text-amber-500 transition-colors" />
                        )}
                      </span>

                      <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 hover:border-slate-800 transition">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className={`text-sm font-bold ${milestone.completed ? 'text-slate-200' : 'text-slate-400'}`}>
                            {milestone.title}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {milestone.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {milestone.completed ? 'Milestone successfully cleared and verified by audit.' : 'Milestone scheduled in current operations cycle.'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 3: Deliverables Checklist, Payment details, & Ticket Messenger */}
            <div className="space-y-8">
              
              {/* Deliverable Sub-tasks */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Deliverables Checklist</h3>
                  <span className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-amber-400 border border-slate-800">
                    {project.tasks.filter(t => t.completed).length}/{project.tasks.length} Done
                  </span>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {project.tasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-850 rounded-xl">
                      <span className={`text-xs ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                        {task.name}
                      </span>
                      {task.completed ? (
                        <span className="text-[9px] font-mono font-bold uppercase text-emerald-400">Verified</span>
                      ) : (
                        <span className="text-[9px] font-mono font-bold uppercase text-amber-500">In Progress</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Installment Financial Panel */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">Financial Statements</h3>
                
                <div className="space-y-3">
                  {project.payments.map((payment) => (
                    <div key={payment.id} className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-mono text-slate-500 font-bold uppercase">Invoice: {payment.invoiceId}</p>
                        <p className="text-xs font-semibold text-slate-200 mt-0.5">₹{payment.amount.toLocaleString('en-IN')}</p>
                      </div>

                      {payment.status === 'paid' ? (
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-mono font-bold uppercase">
                          Paid
                        </span>
                      ) : (
                        <button
                          id={`pay-installment-btn-${payment.id}`}
                          onClick={() => onPayInstallment(project.id, payment.id, payment.amount)}
                          className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-[10px] font-extrabold rounded-lg uppercase transition cursor-pointer"
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Secure Chat & Ticket Helpdesk */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Support Helpdesk</h3>
                    <button
                      id="tracker-new-ticket-btn"
                      onClick={() => setShowNewTicketModal(true)}
                      className="p-1 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-amber-500 text-amber-400 rounded-lg text-xs flex items-center gap-1 px-2.5 py-1.5 cursor-pointer font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Ticket</span>
                    </button>
                  </div>

                  {project.supportTickets.length === 0 ? (
                    <div className="text-center py-8 bg-slate-950/40 rounded-xl border border-slate-850 border-dashed">
                      <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">No active support tickets.</p>
                      <button
                        onClick={() => setShowNewTicketModal(true)}
                        className="text-amber-400 text-xs font-bold hover:underline mt-1 cursor-pointer"
                      >
                        Create a Ticket Now
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Ticket Selector Tabs */}
                      <div className="flex gap-1.5 overflow-x-auto pb-2 border-b border-slate-800">
                        {project.supportTickets.map((ticket) => (
                          <button
                            key={ticket.id}
                            id={`ticket-tab-${ticket.id}`}
                            onClick={() => setActiveTicketId(ticket.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition shrink-0 cursor-pointer ${
                              (activeTicketId === ticket.id || (!activeTicketId && project.supportTickets[0].id === ticket.id))
                                ? 'bg-amber-500 text-slate-950 font-bold'
                                : 'bg-slate-950 text-slate-400 hover:text-white'
                            }`}
                          >
                            {ticket.id}
                            <span className="ml-1 opacity-60 text-[9px]">({ticket.status})</span>
                          </button>
                        ))}
                      </div>

                      {/* Active Ticket Conversation */}
                      {(() => {
                        const activeTicket = project.supportTickets.find(t => t.id === activeTicketId) || project.supportTickets[0];
                        if (!activeTicket) return null;
                        
                        return (
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <p className="text-xs font-bold text-slate-300 truncate max-w-[180px]">{activeTicket.subject}</p>
                              <span className={`text-[9px] uppercase tracking-wider font-bold ${activeTicket.status === 'open' ? 'text-amber-400' : 'text-slate-500'}`}>
                                {activeTicket.status}
                              </span>
                            </div>

                            {/* Messages stream */}
                            <div className="h-44 bg-slate-950/60 p-3 rounded-xl border border-slate-850 overflow-y-auto space-y-2.5 text-xs font-sans">
                              {activeTicket.messages.map((msg, mIdx) => (
                                <div key={mIdx} className={`flex flex-col ${msg.sender === 'client' ? 'items-end' : 'items-start'}`}>
                                  <div className={`p-2.5 rounded-xl max-w-[85%] leading-relaxed ${
                                    msg.sender === 'client'
                                      ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                                      : 'bg-slate-800 text-slate-100 rounded-tl-none'
                                  }`}>
                                    <p>{msg.text}</p>
                                  </div>
                                  <span className="text-[8px] text-slate-500 mt-1 font-mono">{msg.date}</span>
                                </div>
                              ))}
                            </div>

                            {/* Reply Input */}
                            {activeTicket.status === 'open' ? (
                              <form onSubmit={handleSendChatReply} className="flex gap-2">
                                <input
                                  type="text"
                                  placeholder="Type your reply..."
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  className="flex-grow px-3 py-2 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500"
                                />
                                <button
                                  type="submit"
                                  id={`send-reply-${activeTicket.id}`}
                                  className="p-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg font-bold transition flex items-center justify-center cursor-pointer"
                                >
                                  <Send className="w-4 h-4" />
                                </button>
                              </form>
                            ) : (
                              <p className="text-[10px] text-slate-500 text-center font-mono italic">This support ticket was resolved and closed.</p>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* NEW TICKET MODAL */}
          {showNewTicketModal && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
                <button
                  onClick={() => setShowNewTicketModal(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white"
                >
                  <XIcon className="w-5 h-5" />
                </button>

                <h3 className="text-md font-bold text-white uppercase font-mono tracking-wider mb-4">Open Support Ticket</h3>

                <form onSubmit={handleCreateTicketSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Subject / Issue Topic</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Biometric device not responding"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Detailed Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your query or problem in detail. Our executive will respond shortly..."
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold rounded-xl text-sm transition"
                  >
                    Submit Support Ticket
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

// Quick tiny support icons component
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
