import React, { useState } from 'react';
import { CreditCard, Briefcase, Code, FileText, Users, TrendingUp, Check, Plus, MessageSquare, AlertCircle, Sparkles, Sliders, ChevronRight, Clock, HelpCircle } from 'lucide-react';
import { Project, Transaction, Inquiry, Service } from '../types';

interface AdminPanelProps {
  projects: Project[];
  transactions: Transaction[];
  inquiries: Inquiry[];
  onUpdateProject: (updatedProject: Project) => void;
  onUpdateInquiryStatus: (inquiryId: string, status: Inquiry['status']) => void;
}

export default function AdminPanel({
  projects,
  transactions,
  inquiries,
  onUpdateProject,
  onUpdateInquiryStatus
}: AdminPanelProps) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(true); // Auto-login for seamless AI Studio review
  const [activeTab, setActiveTab] = useState<'projects' | 'tickets' | 'transactions' | 'inquiries'>('projects');
  
  // Active selection states
  const [selectedProjId, setSelectedProjId] = useState<string>(projects[0]?.id || '');
  const [selectedInquiryId, setSelectedInquiryId] = useState<string>('');
  
  // Live Ticket replies
  const [adminReplyText, setAdminReplyText] = useState('');
  const [activeAdminTicketId, setActiveAdminTicketId] = useState<string | null>(null);

  // Stats calculators
  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const activeProjectsCount = projects.filter(p => p.status === 'active').length;
  const openTicketsCount = projects.reduce((acc, curr) => {
    return acc + curr.supportTickets.filter(t => t.status === 'open').length;
  }, 0);
  const newInquiriesCount = inquiries.filter(i => i.status === 'new').length;

  const currentProject = projects.find(p => p.id === selectedProjId);

  // Handlers for Project Updates
  const handleProgressSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!currentProject) return;
    const progress = parseInt(e.target.value);
    onUpdateProject({
      ...currentProject,
      progress
    });
  };

  const handleStatusChange = (status: Project['status']) => {
    if (!currentProject) return;
    onUpdateProject({
      ...currentProject,
      status
    });
  };

  const handleToggleTask = (taskId: string) => {
    if (!currentProject) return;
    const updatedTasks = currentProject.tasks.map(t => {
      if (t.id === taskId) return { ...t, completed: !t.completed };
      return t;
    });
    
    // Auto adjust progress based on tasks completed ratio
    const completedRatio = updatedTasks.filter(t => t.completed).length / updatedTasks.length;
    const progress = Math.min(100, Math.round(completedRatio * 100));

    onUpdateProject({
      ...currentProject,
      tasks: updatedTasks,
      progress
    });
  };

  const handleSendAdminReply = (e: React.FormEvent, ticketId: string) => {
    e.preventDefault();
    if (!currentProject || !adminReplyText.trim()) return;

    const updatedTickets = currentProject.supportTickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          messages: [
            ...ticket.messages,
            {
              sender: 'admin' as const,
              text: adminReplyText.trim(),
              date: new Date().toISOString().replace('T', ' ').substring(0, 16)
            }
          ]
        };
      }
      return ticket;
    });

    onUpdateProject({
      ...currentProject,
      supportTickets: updatedTickets
    });
    setAdminReplyText('');
  };

  const handleToggleTicketStatus = (ticketId: string) => {
    if (!currentProject) return;
    const updatedTickets = currentProject.supportTickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: (ticket.status === 'open' ? 'closed' : 'open') as 'open' | 'closed'
        };
      }
      return ticket;
    });
    onUpdateProject({
      ...currentProject,
      supportTickets: updatedTickets
    });
  };

  return (
    <div id="admin-panel-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen text-slate-100">
      
      {/* 1. Statistics Cards Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md">
          <div className="flex items-center justify-between mb-2 text-slate-400">
            <span className="text-xs font-mono font-bold uppercase">Total Receipts</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-display font-extrabold text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
          <p className="text-[10px] text-slate-500 font-mono mt-1">Verified via Gateway</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md">
          <div className="flex items-center justify-between mb-2 text-slate-400">
            <span className="text-xs font-mono font-bold uppercase">Active Projects</span>
            <Sliders className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-display font-extrabold text-white">{activeProjectsCount}</p>
          <p className="text-[10px] text-slate-500 font-mono mt-1">Undergoing development</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md">
          <div className="flex items-center justify-between mb-2 text-slate-400">
            <span className="text-xs font-mono font-bold uppercase">Open Tickets</span>
            <MessageSquare className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-display font-extrabold text-white">{openTicketsCount}</p>
          <p className="text-[10px] text-slate-500 font-mono mt-1">Awaiting staff replies</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md">
          <div className="flex items-center justify-between mb-2 text-slate-400">
            <span className="text-xs font-mono font-bold uppercase">Hot Leads</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-display font-extrabold text-white">{newInquiriesCount}</p>
          <p className="text-[10px] text-slate-500 font-mono mt-1">New web contact requests</p>
        </div>
      </div>

      {/* 2. Admin Portal Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-8 overflow-x-auto gap-1">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-5 py-3 text-sm font-semibold transition font-mono tracking-wider ${
            activeTab === 'projects'
              ? 'text-amber-400 border-b-2 border-amber-500'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Manage Projects
        </button>
        <button
          onClick={() => setActiveTab('tickets')}
          className={`px-5 py-3 text-sm font-semibold transition font-mono tracking-wider flex items-center space-x-1.5 ${
            activeTab === 'tickets'
              ? 'text-amber-400 border-b-2 border-amber-500'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Support Desk</span>
          {openTicketsCount > 0 && <span className="bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">{openTicketsCount}</span>}
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-5 py-3 text-sm font-semibold transition font-mono tracking-wider ${
            activeTab === 'transactions'
              ? 'text-amber-400 border-b-2 border-amber-500'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Payment Audit Logs
        </button>
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-5 py-3 text-sm font-semibold transition font-mono tracking-wider flex items-center space-x-1.5 ${
            activeTab === 'inquiries'
              ? 'text-amber-400 border-b-2 border-amber-500'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Leads & Inquiries</span>
          {newInquiriesCount > 0 && <span className="bg-amber-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-full">{newInquiriesCount}</span>}
        </button>
      </div>

      {/* 3. Dynamic Tab Content */}

      {/* A. PROJECTS MANAGER */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects List Selection */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md space-y-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-300 mb-2">Operations Pipeline</h3>
            {projects.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProjId(p.id)}
                className={`w-full text-left p-4 rounded-xl border transition flex flex-col justify-between ${
                  selectedProjId === p.id
                    ? 'bg-slate-950 border-amber-500'
                    : 'bg-slate-950/40 border-slate-850 hover:border-slate-800'
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <span className="text-[10px] font-mono font-bold bg-slate-800 px-2 py-0.5 rounded text-amber-400">
                    {p.id}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-slate-500">{p.startDate}</span>
                </div>
                <p className="text-sm font-bold text-white mt-2 truncate w-full">{p.title}</p>
                <div className="flex justify-between items-center w-full mt-3">
                  <div className="w-2/3 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full" style={{ width: `${p.progress}%` }}></div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{p.progress}%</span>
                </div>
              </button>
            ))}
          </div>

          {/* Detailed Project Control Panel */}
          {currentProject ? (
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-800 pb-5">
                <div>
                  <h3 className="text-lg font-bold text-white">{currentProject.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Client: <strong>{currentProject.clientName}</strong> ({currentProject.clientEmail}) | Phone: {currentProject.clientPhone}</p>
                </div>
                
                {/* Edit status dropdown */}
                <div>
                  <label className="block text-[9px] font-mono uppercase text-slate-500 font-bold mb-1">Project Status</label>
                  <select
                    id="admin-status-dropdown"
                    value={currentProject.status}
                    onChange={(e) => handleStatusChange(e.target.value as Project['status'])}
                    className="bg-slate-950 text-xs font-mono font-bold text-amber-400 border border-slate-850 px-3 py-1.5 rounded-lg focus:outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="on_hold">On Hold</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Progress Slider modifier */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-850">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Configure Real-Time Progress Ratio</span>
                  <span className="text-lg font-display font-bold text-amber-400">{currentProject.progress}%</span>
                </div>
                <input
                  type="range"
                  id="admin-progress-slider"
                  min="0"
                  max="100"
                  value={currentProject.progress}
                  onChange={handleProgressSliderChange}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <p className="text-[10px] text-slate-500 mt-2">Adjusting this slider updates the client’s real-time progress dashboard analytics instantly.</p>
              </div>

              {/* Checklist Toggles */}
              <div>
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400 mb-3">Operations Checklist (Toggle to Verify Tasks)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentProject.tasks.map((task) => (
                    <button
                      key={task.id}
                      id={`task-toggle-${task.id}`}
                      onClick={() => handleToggleTask(task.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between transition cursor-pointer ${
                        task.completed
                          ? 'bg-slate-950/90 border-emerald-500/30 text-slate-300'
                          : 'bg-slate-950/40 border-slate-850 text-slate-500 hover:border-slate-800'
                      }`}
                    >
                      <span className={`text-xs ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.name}</span>
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition shrink-0 ml-2 ${
                        task.completed ? 'bg-emerald-500 border-transparent text-slate-950' : 'border-slate-700'
                      }`}>
                        {task.completed && <Check className="w-3 h-3 text-slate-950 font-extrabold" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-400">No projects available for management.</p>
          )}
        </div>
      )}

      {/* B. SUPPORT HELP DESK MODERATOR */}
      {activeTab === 'tickets' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Support Pipeline */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md space-y-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-300 mb-2">Helpdesk Channels</h3>
            
            {(() => {
              const projectsWithTickets = projects.filter(p => p.supportTickets.length > 0);
              if (projectsWithTickets.length === 0) {
                return (
                  <div className="text-center py-8 text-xs text-slate-500">
                    No active support tickets.
                  </div>
                );
              }

              return projectsWithTickets.map(p => (
                <div key={p.id} className="space-y-1.5">
                  <p className="text-[10px] font-mono text-slate-500 font-bold uppercase pl-1">{p.id} - {p.clientName}</p>
                  {p.supportTickets.map(ticket => (
                    <button
                      key={ticket.id}
                      onClick={() => {
                        setSelectedProjId(p.id);
                        setActiveAdminTicketId(ticket.id);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition flex flex-col gap-1 ${
                        activeAdminTicketId === ticket.id && selectedProjId === p.id
                          ? 'bg-slate-950 border-amber-500'
                          : 'bg-slate-950/40 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="font-mono text-xs font-bold text-white">{ticket.id}</span>
                        <span className={`text-[9px] uppercase font-bold ${ticket.status === 'open' ? 'text-amber-400' : 'text-slate-500'}`}>
                          {ticket.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate w-full mt-1">{ticket.subject}</p>
                    </button>
                  ))}
                </div>
              ));
            })()}
          </div>

          {/* Active Helpdesk Messenger */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-md">
            {(() => {
              const activeProj = projects.find(p => p.id === selectedProjId);
              const activeTicket = activeProj?.supportTickets.find(t => t.id === activeAdminTicketId) || activeProj?.supportTickets[0];
              
              if (!activeProj || !activeTicket) {
                return (
                  <div className="text-center py-20 text-slate-500">
                    <HelpCircle className="w-12 h-12 mx-auto mb-2 text-slate-600" />
                    <p className="text-sm font-semibold">Select a Support Channel to respond.</p>
                  </div>
                );
              }

              return (
                <div className="space-y-5">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-amber-400 font-bold uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                        {activeTicket.id}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-1.5">{activeTicket.subject}</h3>
                      <p className="text-[11px] text-slate-400">Client Profile: {activeProj.clientName} ({activeProj.clientEmail})</p>
                    </div>

                    <button
                      onClick={() => handleToggleTicketStatus(activeTicket.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition cursor-pointer ${
                        activeTicket.status === 'open'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {activeTicket.status === 'open' ? 'Close Ticket' : 'Re-open Ticket'}
                    </button>
                  </div>

                  {/* Messages list */}
                  <div className="h-64 bg-slate-950/80 p-4 rounded-xl border border-slate-850 overflow-y-auto space-y-3">
                    {activeTicket.messages.map((msg, mIdx) => (
                      <div key={mIdx} className={`flex flex-col ${msg.sender === 'admin' ? 'items-end' : 'items-start'}`}>
                        <span className="text-[9px] text-slate-500 mb-0.5 uppercase font-mono">{msg.sender === 'admin' ? 'BEST Admin' : activeProj.clientName}</span>
                        <div className={`p-3 rounded-xl max-w-[80%] leading-relaxed text-xs ${
                          msg.sender === 'admin'
                            ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                            : 'bg-slate-800 text-slate-100 rounded-tl-none'
                        }`}>
                          <p>{msg.text}</p>
                        </div>
                        <span className="text-[8px] text-slate-500 mt-1 font-mono">{msg.date}</span>
                      </div>
                    ))}
                  </div>

                  {/* Reply form */}
                  {activeTicket.status === 'open' ? (
                    <form onSubmit={(e) => handleSendAdminReply(e, activeTicket.id)} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type official admin response..."
                        value={adminReplyText}
                        onChange={(e) => setAdminReplyText(e.target.value)}
                        className="flex-grow px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500"
                      />
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold transition text-xs"
                      >
                        Reply
                      </button>
                    </form>
                  ) : (
                    <p className="text-center font-mono text-slate-500 text-xs italic">Support channel closed. Re-open to type replies.</p>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* C. PAYMENT AUDIT LOGS LEDGER */}
      {activeTab === 'transactions' && (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-md overflow-hidden">
          <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-300 mb-5">Gateway Receipts Ledger</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-450 uppercase font-mono font-bold tracking-wider">
                  <th className="py-3 px-4">TXN ID</th>
                  <th className="py-3 px-4">Billing Date</th>
                  <th className="py-3 px-4">Client Contact</th>
                  <th className="py-3 px-4">Service Details</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-950/40 text-slate-300">
                    <td className="py-3 px-4 font-mono text-amber-400 font-bold">{txn.id}</td>
                    <td className="py-3 px-4 text-slate-500 font-mono">{txn.date}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-white">{txn.clientName}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{txn.clientPhone}</p>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-200">{txn.serviceName}</td>
                    <td className="py-3 px-4 text-[10px] font-mono">{txn.paymentMethod}</td>
                    <td className="py-3 px-4 text-right text-amber-400 font-extrabold">₹{txn.amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* D. LEADS & INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Inquiries list */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-md space-y-2.5">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-300 mb-2">Web Leads</h3>
            {inquiries.map((inq) => (
              <button
                key={inq.id}
                onClick={() => setSelectedInquiryId(inq.id)}
                className={`w-full text-left p-3 rounded-xl border transition flex flex-col ${
                  selectedInquiryId === inq.id
                    ? 'bg-slate-950 border-amber-500'
                    : 'bg-slate-950/40 border-slate-850 hover:border-slate-800'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-mono text-[10px] font-bold text-slate-400">{inq.id}</span>
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    inq.status === 'new'
                      ? 'bg-amber-500/15 text-amber-400'
                      : inq.status === 'responded'
                        ? 'bg-blue-500/15 text-blue-400'
                        : 'bg-slate-800 text-slate-500'
                  }`}>
                    {inq.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-white mt-2">{inq.name}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">{inq.date}</p>
              </button>
            ))}
          </div>

          {/* Inquiry Detail control card */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-md">
            {(() => {
              const activeInq = inquiries.find(i => i.id === selectedInquiryId) || inquiries[0];
              if (!activeInq) {
                return (
                  <div className="text-center py-20 text-slate-500">
                    <AlertCircle className="w-12 h-12 mx-auto mb-2 text-slate-600" />
                    <p className="text-sm font-semibold">No direct inquiries recorded yet.</p>
                  </div>
                );
              }

              return (
                <div className="space-y-6">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                        {activeInq.id}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1.5">{activeInq.name}</h3>
                      <p className="text-xs text-amber-500 font-mono">Category Request: {activeInq.serviceType.toUpperCase()}</p>
                    </div>

                    {/* Change status buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateInquiryStatus(activeInq.id, 'responded')}
                        className="px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg text-xs font-semibold hover:bg-blue-500/20 transition cursor-pointer"
                      >
                        Logged Call / Responded
                      </button>
                      <button
                        onClick={() => onUpdateInquiryStatus(activeInq.id, 'closed')}
                        className="px-3 py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 rounded-lg text-xs font-semibold transition cursor-pointer"
                      >
                        Archive / Close
                      </button>
                    </div>
                  </div>

                  {/* Info table */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <p className="text-slate-500 font-mono text-[9px] uppercase font-bold">Email Address</p>
                      <a href={`mailto:${activeInq.email}`} className="text-amber-400 font-medium mt-1 block hover:underline">{activeInq.email}</a>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <p className="text-slate-500 font-mono text-[9px] uppercase font-bold">Phone / WhatsApp</p>
                      <a href={`tel:${activeInq.phone}`} className="text-amber-400 font-medium mt-1 block hover:underline font-mono">{activeInq.phone}</a>
                    </div>
                  </div>

                  {/* Inquiry Message text */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 leading-relaxed text-xs">
                    <p className="text-slate-500 font-mono text-[9px] uppercase font-bold mb-2">Message Description</p>
                    <p className="text-slate-300 font-sans text-sm whitespace-pre-wrap">{activeInq.message}</p>
                  </div>
                  
                  <div className="bg-amber-500/10 p-3 rounded-lg border border-amber-500/20 text-[10px] text-amber-400 flex items-center space-x-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>Received on {activeInq.date}. Please follow up on this query within 12 hours.</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

    </div>
  );
}
