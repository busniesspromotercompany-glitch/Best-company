import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare, Landmark, HelpCircle, ArrowRight } from 'lucide-react';
import { Inquiry } from '../types';

interface ContactUsProps {
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => string;
}

export default function ContactUs({ onSubmitInquiry }: ContactUsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('it');
  const [message, setMessage] = useState('');
  
  const [successInqId, setSuccessInqId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) return;

    const newId = onSubmitInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      serviceType,
      message: message.trim()
    });

    setSuccessInqId(newId);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const faqs = [
    {
      q: "BEST Company Bhopal kya services provide karti hai?",
      a: "Hum ek multiphase corporate consultancy firm hain. Hum Job Placement assistance, Custom Software/IT Development, AMC IT Support, Authorized Kiosk Banking Point (CSP) setup, Government Tendering documentation, aur skilled Manpower solutions provide karte hain."
    },
    {
      q: "Kiosk Banking CSP outlet setup karne ki eligibility kya hai?",
      a: "Aapke paas ek 100-150 sq.ft ki shop, Computer/Laptop, reliable Internet, aur standard KYC documents (Aadhaar, PAN, Police character verification, IIBF Certificate) hone chahiye. Full assistance hum provide karte hain."
    },
    {
      q: "Government Tendering process mein aap kaise assist karte hain?",
      a: "Hum class-3 Digital Signature Certificate (DSC) activation, Daily MP Govt Tender search alerts, precise BOQ calculations assistance, Technical documents compile karna, aur direct bid upload support provide karte hain."
    },
    {
      q: "Job Placement assist program mein candidates ko kya milta hai?",
      a: "Candidate registration ke baad professional resume writing, technical grooming workshops, aur direct MNCs ya Bhopal local companies mein assured interview schedules (minimum 5 calls) provide kiye jaate hain."
    },
    {
      q: "IT Development projects ka progress tracker kaise kaam karta hai?",
      a: "Apna order/package book karne ke baad aapko ek tracking ID (e.g., BEST-101) milta hai. Use web home page par daalkar aap apne project ke milestones, checklist items, payments ledger, aur support tickets live track kar sakte hain."
    }
  ];

  return (
    <div id="contact-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-slate-100 min-h-screen">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">Let’s Connect & Partner</h1>
        <p className="text-sm text-slate-400 mt-2">
          Consultation call ke liye direct phone karein ya inquiry form bharein. Hamari Bhopal operations team aapse jald hi contact karegi.
        </p>
      </div>

      {/* Grid: Contact details + form */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
        
        {/* Info Column (2/5) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>

            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-300 border-b border-slate-800 pb-3">Corporate Headquarters</h3>
            
            <div className="flex items-start space-x-4">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-mono">Operations Address</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  BEST Company Bhopal office, MP Nagar Zone-II, Near Board Office Square, Bhopal, Madhya Pradesh - 462011, India
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-amber-400 shrink-0 animate-pulse">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-mono">Immediate Consulting Call</h4>
                <a href="tel:+919201911536" className="text-base font-extrabold text-amber-400 hover:underline mt-1 block font-mono">
                  +91 9201911536
                </a>
                <p className="text-[10px] text-slate-500 mt-0.5">Direct Operational Support (10:00 AM - 7:00 PM)</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-mono">Support Email</h4>
                <a href="mailto:office.fiaglobal@gmail.com" className="text-sm font-semibold text-slate-300 hover:underline mt-1 block">
                  office.fiaglobal@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-amber-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-mono">Business Working Hours</h4>
                <p className="text-xs text-slate-400 mt-1">Monday - Saturday: 10:00 AM to 07:00 PM</p>
                <p className="text-xs text-slate-500">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Quick notice block */}
          <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex items-start space-x-3 text-xs text-amber-400">
            <Landmark className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-sans">
              <strong>Need Kiosk Banking Franchise CSP or Government Tendering Help?</strong> Hum full paperwork, portal training, DSC token activation, and hardware supply provide karte hain.
            </p>
          </div>
        </div>

        {/* Form Column (3/5) */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
          <h3 className="text-md font-bold uppercase font-mono tracking-wider text-slate-200 mb-6">Send Direct Business Inquiry</h3>
          
          {successInqId ? (
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 text-center space-y-4 py-8 animate-in zoom-in-95 duration-200">
              <div className="mx-auto bg-emerald-500/10 p-3 rounded-full border border-emerald-500/20 w-12 h-12 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">Inquiry Lodged Successfully!</h4>
                <p className="text-xs text-slate-400 mt-1">Thank you for contacting us. Your lead record ID is:</p>
                <p className="text-lg font-mono font-extrabold text-amber-400 mt-2 bg-slate-900 py-1.5 px-4 rounded-xl border border-slate-800 inline-block">{successInqId}</p>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                Our consultancy specialist will review your request and call you back on your mobile within 2 business hours.
              </p>
              <button
                onClick={() => setSuccessInqId(null)}
                className="px-5 py-2 bg-slate-900 text-slate-300 hover:text-white rounded-lg text-xs font-semibold border border-slate-800 hover:border-slate-700 transition cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Your Name <span className="text-amber-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Sahu"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-700 focus:outline-none focus:border-amber-500 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Mobile/WhatsApp <span className="text-amber-500">*</span></label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-700 focus:outline-none focus:border-amber-500 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Email Address <span className="text-amber-500">*</span></label>
                  <input
                    type="email"
                    required
                    placeholder="ramesh@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-700 focus:outline-none focus:border-amber-500 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Service Required <span className="text-amber-500">*</span></label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 focus:outline-none focus:border-amber-500 text-xs font-mono"
                  >
                    <option value="it">IT Development & Support</option>
                    <option value="placement">Job Placement Assistance</option>
                    <option value="banking">Kiosk Banking CSP Setup</option>
                    <option value="tendering">Government Tendering Help</option>
                    <option value="manpower">Manpower Staffing Supply</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1 font-bold">Inquiry Message <span className="text-amber-500">*</span></label>
                <textarea
                  required
                  rows={5}
                  placeholder="Aapki requirement detail mein likhein (e.g. I need 20 security guards for my warehouse / I want to register for placements)..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-700 focus:outline-none focus:border-amber-500 text-xs leading-relaxed"
                />
              </div>

              <button
                type="submit"
                id="contact-submit-inq-btn"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold rounded-xl text-xs transition shadow flex items-center justify-center space-x-2 cursor-pointer uppercase"
              >
                <span>Submit Inquiry Sheet</span>
                <Send className="w-4 h-4 text-slate-950" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Bilingual FAQ section */}
      <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl max-w-4xl mx-auto">
        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider font-mono flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-500" />
          <span>Bilingual FAQ - Frequently Asked Questions</span>
        </h3>
        
        <div className="space-y-4 divide-y divide-slate-850">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`pt-4 ${idx === 0 ? 'pt-0' : ''}`}>
              <h4 className="text-xs sm:text-sm font-extrabold text-white flex items-start gap-1.5 font-sans">
                <span className="text-amber-500 font-mono">Q.</span>
                <span>{faq.q}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-2 pl-4 leading-relaxed font-sans">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
