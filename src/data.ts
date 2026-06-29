import { Service, Project, Transaction, Inquiry } from './types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'it-dev-enterprise',
    name: 'Enterprise IT Development Package',
    category: 'it',
    price: 45000,
    description: 'Complete end-to-end custom software development including modern web portals, mobile apps, database integrations, and custom dashboards tailored for your business.',
    features: [
      'Responsive Web App (React + Vite)',
      'Secure Node.js / Express Backend',
      'Database integration (MongoDB/PostgreSQL)',
      '1 Year Free Hosting & Maintenance',
      'SEO & Google Analytics Integration'
    ],
    badge: 'Popular',
    icon: 'Code'
  },
  {
    id: 'it-support-retainer',
    name: 'Premium IT Support & Maintenance',
    category: 'it',
    price: 12500,
    description: 'Dedicated support for your organization’s IT infrastructure. Includes network support, server management, daily automated backups, and 24/7 emergency troubleshooting.',
    features: [
      '24/7 Dedicated Call & Remote Support',
      'Regular Server & Database Backups',
      'Network Security Audits & Firewalls',
      'Hardware & Software Troubleshooting',
      'Monthly Infrastructure Health Reports'
    ],
    badge: 'Enterprise',
    icon: 'Shield'
  },
  {
    id: 'job-placement-premium',
    name: 'Executive Job Placement & Training',
    category: 'placement',
    price: 4999,
    description: 'Personalized career advancement package. Direct matching with top tier companies in Bhopal, Indore, and MNC hubs, along with interview prep and resume builder workshops.',
    features: [
      'Assured 5 Direct Interview Line-ups',
      'Professional ATS Resume Writing',
      'One-on-One Mock Interview Sessions',
      'Aptitude & Technical Grooming Classes',
      'Lifetime Membership to BEST Placement Club'
    ],
    badge: 'Hot Seller',
    icon: 'Briefcase'
  },
  {
    id: 'kiosk-banking-setup',
    name: 'Kiosk Banking Franchise Setup',
    category: 'banking',
    price: 15000,
    description: 'Get your authorized CSP (Customer Service Point) / Kiosk Banking Outlet. We assist in full documentation, biometric machine procurement, portal activation, and hands-on training.',
    features: [
      'Authorized CSP Code Activation',
      'Biometric Fingerprint Scanner Device',
      'Official Thermal Printer & Banner Kit',
      'Portal Interface Training & Certification',
      'Commission-based Income Guidance'
    ],
    badge: 'Govt Approved',
    icon: 'CreditCard'
  },
  {
    id: 'govt-tendering-consult',
    name: 'Government Tendering Consultation',
    category: 'tendering',
    price: 8500,
    description: 'End-to-end assistance in discovering and bidding for MP state and Central Government tenders. We handle full documentation, digital signature token registration, and dynamic costing strategies.',
    features: [
      'Class 3 Digital Signature (DSC) Token',
      'Daily Tender Alert Notifications (MP Tender)',
      'Technical Bid Document Preparation',
      'BOQ (Bill of Quantity) Calculation Help',
      'Post-bid Support & EMD Refund Tracking'
    ],
    badge: 'Recommended',
    icon: 'FileText'
  },
  {
    id: 'manpower-service-bulk',
    name: 'Technical & Skilled Manpower Supply',
    category: 'manpower',
    price: 25000,
    description: 'Contractual manpower solutions for offices, factories, and tech parks. We supply screened and background-verified software engineers, IT executives, office assistants, and security personnel.',
    features: [
      'Pre-screened & Background Verified Candidates',
      'Full Payroll & Compliance Management',
      'Quick Staff Replacement Policy',
      'Tailored Onboarding Support',
      'Flexible Short-term & Long-term Contracts'
    ],
    badge: 'B2B Solutions',
    icon: 'Users'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'BEST-101',
    clientName: 'Rajesh Kumar',
    clientEmail: 'rajesh.k@bhopalbuilders.com',
    clientPhone: '9826012345',
    companyName: 'Bhopal Builders & Infra',
    title: 'Enterprise ERP & Customer Portal',
    category: 'it',
    progress: 75,
    status: 'active',
    startDate: '2026-05-10',
    estimatedCompletion: '2026-07-20',
    milestones: [
      { title: 'Project Discovery & Design Approval', date: '2026-05-15', completed: true },
      { title: 'Database Schema & Core Backend Development', date: '2026-06-01', completed: true },
      { title: 'React Frontend Implementation & API Integration', date: '2026-06-20', completed: true },
      { title: 'Payment Gateway Integration & Admin Controls', date: '2026-07-05', completed: false },
      { title: 'Final Testing, Deploy, & Hands-on Handover', date: '2026-07-20', completed: false }
    ],
    tasks: [
      { id: 't1', name: 'UI/UX Mockups Figma Design', completed: true },
      { id: 't2', name: 'Database Architecture Definition', completed: true },
      { id: 't3', name: 'Secure User Auth & JWT Implementation', completed: true },
      { id: 't4', name: 'Admin Dashboard Panels', completed: true },
      { id: 't5', name: 'SMS & Email Notification Service', completed: false },
      { id: 't6', name: 'UAT testing with Client Team', completed: false }
    ],
    payments: [
      { id: 'p1', amount: 15000, date: '2026-05-10', status: 'paid', invoiceId: 'INV-101-A' },
      { id: 'p2', amount: 15000, date: '2026-06-15', status: 'paid', invoiceId: 'INV-101-B' },
      { id: 'p3', amount: 15000, date: '2026-07-15', status: 'pending', invoiceId: 'INV-101-C' }
    ],
    supportTickets: [
      {
        id: 'TCK-401',
        subject: 'Database connection delay during high loads',
        status: 'closed',
        messages: [
          { sender: 'client', text: 'Hi support team, we noticed some minor queries are taking ~2 seconds in the staging setup.', date: '2026-06-10 11:30' },
          { sender: 'admin', text: 'Hello Rajesh! We optimized the indexes on the staging DB. Could you please check now?', date: '2026-06-10 14:15' },
          { sender: 'client', text: 'Great work, now loading under 150ms. Closing ticket.', date: '2026-06-11 09:30' }
        ]
      },
      {
        id: 'TCK-402',
        subject: 'Inquiry on final invoice and AMC details',
        status: 'open',
        messages: [
          { sender: 'client', text: 'Could you please send the yearly maintenance AMC contract document details for review?', date: '2026-06-27 10:00' }
        ]
      }
    ]
  },
  {
    id: 'BEST-102',
    clientName: 'Priyanka Sharma',
    clientEmail: 'priyanka.sharma@gmail.com',
    clientPhone: '9179067890',
    companyName: 'Sharma Online Grahak Seva',
    title: 'Kiosk Banking SBI CSP Setup',
    category: 'banking',
    progress: 40,
    status: 'active',
    startDate: '2026-06-12',
    estimatedCompletion: '2026-07-15',
    milestones: [
      { title: 'Document Verification & BCA Application submission', date: '2026-06-15', completed: true },
      { title: 'Bank Link Approval & CSP Code Generation', date: '2026-06-25', completed: true },
      { title: 'Biometric Devices Procurement & Banner Dispatch', date: '2026-07-02', completed: false },
      { title: 'Portal Training, Commission Setup & Soft Launch', date: '2026-07-15', completed: false }
    ],
    tasks: [
      { id: 't11', name: 'Submit Police Verification Certificate', completed: true },
      { id: 't12', name: 'Submit IIBF Certificate & Adhaar KYC', completed: true },
      { id: 't13', name: 'Bank CSP Code Allocation', completed: true },
      { id: 't14', name: 'Biometric Scanner Device Setup', completed: false },
      { id: 't15', name: 'Banners, Register and Stationery delivery', completed: false }
    ],
    payments: [
      { id: 'p11', amount: 8000, date: '2026-06-12', status: 'paid', invoiceId: 'INV-102-A' },
      { id: 'p12', amount: 7000, date: '2026-07-05', status: 'pending', invoiceId: 'INV-102-B' }
    ],
    supportTickets: [
      {
        id: 'TCK-501',
        subject: 'Police verification document submission help',
        status: 'open',
        messages: [
          { sender: 'client', text: 'Where should I upload the police character certificate for CSP registration?', date: '2026-06-26 15:45' },
          { sender: 'admin', text: 'Please send a scanned copy directly here or on our WhatsApp (9201911536). Our operations team will link it with your IIBF application.', date: '2026-06-27 12:20' }
        ]
      }
    ]
  },
  {
    id: 'BEST-103',
    clientName: 'Anil Mishra',
    clientEmail: 'anil.mishra@vidishainfra.com',
    clientPhone: '7552423344',
    companyName: 'Vidisha Infrastructure Group',
    title: 'MP PWD Smart Roads Tender Assistance',
    category: 'tendering',
    progress: 100,
    status: 'completed',
    startDate: '2026-05-25',
    estimatedCompletion: '2026-06-20',
    milestones: [
      { title: 'Digital Signature (DSC) Class 3 Activation', date: '2026-05-26', completed: true },
      { title: 'Technical Bid Documents & BOQ Review', date: '2026-06-05', completed: true },
      { title: 'Bid Submission on MP Tenders portal', date: '2026-06-15', completed: true },
      { title: 'Technical Bid Presentation & Clearance', date: '2026-06-20', completed: true }
    ],
    tasks: [
      { id: 't21', name: 'Obtain class-3 DSC token for Anil Mishra', completed: true },
      { id: 't22', name: 'Review experience certificates & Solvency', completed: true },
      { id: 't23', name: 'BOQ Excel Sheet preparation', completed: true },
      { id: 't24', name: 'E-payment of EMD amount & portal uploading', completed: true },
      { id: 't25', name: 'Tender opening status check and reporting', completed: true }
    ],
    payments: [
      { id: 'p21', amount: 8500, date: '2026-05-25', status: 'paid', invoiceId: 'INV-103-A' }
    ],
    supportTickets: []
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-940218',
    date: '2026-06-27 11:22',
    amount: 15000,
    serviceId: 'kiosk-banking-setup',
    serviceName: 'Kiosk Banking Franchise Setup',
    clientName: 'Vikram Singh Rajput',
    clientEmail: 'vikram.rajput@gmail.com',
    clientPhone: '9425098765',
    paymentMethod: 'UPI (PhonePe)',
    status: 'success'
  },
  {
    id: 'TXN-492041',
    date: '2026-06-25 16:45',
    amount: 8500,
    serviceId: 'govt-tendering-consult',
    serviceName: 'Government Tendering Consultation',
    clientName: 'Shree Balaji Enterprises',
    clientEmail: 'balaji.ent@outlook.com',
    clientPhone: '9926123456',
    paymentMethod: 'Netbanking (SBI)',
    status: 'success'
  },
  {
    id: 'TXN-301928',
    date: '2026-06-24 10:15',
    amount: 4999,
    serviceId: 'job-placement-premium',
    serviceName: 'Executive Job Placement & Training',
    clientName: 'Sanjay Sharma',
    clientEmail: 'sanjay.sharma2026@gmail.com',
    clientPhone: '9202521100',
    paymentMethod: 'Credit Card (HDFC)',
    status: 'success'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'INQ-1001',
    name: 'Amit Patel',
    email: 'amit.patel@jabalpurtech.com',
    phone: '9893044556',
    serviceType: 'it',
    message: 'We are looking to hire 15 software support personnel and developers for our new office branch in Bhopal. Please send pricing models and resumes.',
    date: '2026-06-28 09:30',
    status: 'new'
  },
  {
    id: 'INQ-1002',
    name: 'Madhurima Sen',
    email: 'madhurima.s@gmail.com',
    phone: '9111244332',
    serviceType: 'placement',
    message: 'I completed my B.Tech in CSE from UIT-RGPV Bhopal in 2025. Looking for Placement Assistance in IT development roles. Please guide me on next steps.',
    date: '2026-06-27 14:10',
    status: 'responded'
  },
  {
    id: 'INQ-1003',
    name: 'Gaurav Agrawal',
    email: 'gaurav.agrawal@kiosksewa.in',
    phone: '9425112233',
    serviceType: 'banking',
    message: 'Interested in opening a Bank of Baroda Kiosk Banking CSP in Sehore region. I have an internet connection and a small shop space. Please call back.',
    date: '2026-06-26 11:15',
    status: 'new'
  }
];
