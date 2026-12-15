/**
 * Résumé content for /resume — ported from the old Jekyll résumé site
 * (github.com/andrewamason/resume, resume.andrewamason.tech, last updated
 * March 2025). Edit here; the page, JSON-LD and /llms.txt read from it.
 */

export const RESUME_HEADER = {
  title: 'Manager, IT Infrastructure | Technology Leader',
  intro:
    'As a seasoned IT Infrastructure leader with over a decade of experience, I have a proven track record in designing, implementing, and managing complex systems across diverse industries. I’m currently Manager of IT Infrastructure at Citrin Cooperman; before that, as Senior Manager of IT Infrastructure at CareCentrix, I led a team of highly skilled and diverse server engineers, drove large-scale projects, and managed vendor relationships to ensure seamless IT operations. My expertise encompasses Microsoft products, the VMware technology stack, Linux/Unix operating systems, datacenter architecture, storage technologies, and corporate cloud infrastructure. I am committed to leveraging my technical acumen and leadership skills to drive innovation and operational excellence in IT infrastructure.',
  /**
   * Extra contact lines for the header, e.g. a phone number or mailing
   * address. The old résumé published both; they're left off here.
   */
  contactExtras: [] as string[],
};

export interface Job {
  company: string;
  position: string;
  location: string;
  dates: string;
  summary: string;
  bullets?: string[];
}

export const EXPERIENCE: Job[] = [
  {
    company: 'Citrin Cooperman',
    position: 'Manager, IT Infrastructure',
    location: 'Remote',
    dates: '2025 – Present',
    summary:
      "Lead IT infrastructure operations for one of the largest U.S. accounting and advisory firms, spanning AWS, Microsoft 365 / Azure, and VMware environments — hybrid cloud architecture, virtualization, identity (Entra ID / M365), endpoint, and core infrastructure services. Drive infrastructure integration during the firm's growth and M&A cycle, onboarding acquired firms into Citrin Cooperman's identity, network, and cloud environments.",
  },
  {
    company: 'CareCentrix Inc',
    position: 'Sr Manager IT Infrastructure',
    location: 'Remote',
    dates: 'Oct 2024 – 2025',
    summary:
      'Reporting to the VP of IT Infrastructure, provided oversight, guidance and direction to the Windows Engineering team, and assisted the VP with large departmental projects, vendor relationships, and stakeholder management. The team’s responsibilities included:',
    bullets: [
      'Microsoft Cloud Products',
      'Windows Server & Active Directory',
      'VMware Infrastructure',
      'Storage Array Administration',
      'Datacenter Server Hardware Maintenance',
      'DR & BC Planning & Testing',
      'Corporate Cloud Infrastructure (AWS/Azure)',
    ],
  },
  {
    company: 'CareCentrix Inc',
    position: 'Manager IT Infrastructure',
    location: 'Remote',
    dates: 'Mar 2022 – Oct 2024',
    summary:
      'Reporting to the Director of Business Technology Infrastructure, responsible for providing oversight, guidance and direction to the Windows Engineering team, as well as assisting the Director with large projects, vendor relationships, and stakeholder management. The team manages Microsoft products, VMware infrastructure, datacenter server and storage technologies, and corporate cloud infrastructure.',
  },
  {
    company: 'CareCentrix Inc',
    position: 'Lead Systems Engineer',
    location: 'Remote',
    dates: 'Oct 2020 – Mar 2022',
    summary:
      'Reporting to the Sr Director of Business Technology Infrastructure, responsible for providing oversight, guidance and direction to the Windows Engineering team, as well as assisting the Sr Director with large projects, vendor relationships, and stakeholder management. The Windows Engineering team is responsible for Microsoft products such as Windows Server, SCCM, Exchange and SharePoint; VMware infrastructure management and oversight, including VMware ESX and vCenter and nightly backup of the virtual infrastructure; and all datacenter server and storage technologies, including the Cisco UCS environment, Dell MX blade chassis, and HPE Nimble and NetApp storage arrays.',
  },
  {
    company: 'CareCentrix Inc',
    position: 'Sr Systems Architect',
    location: 'Remote',
    dates: 'Nov 2018 – Oct 2020',
    summary:
      'Key contributor to the Server Administration & Engineering team, responsible for the design, implementation, and support of the Windows Server environment, including Windows Server, SCCM, Exchange, SharePoint, VMware ESX, vCenter, and nightly backup of the virtual infrastructure, plus all datacenter server and storage technologies (Cisco UCS, Dell MX blade chassis, HPE Nimble and NetApp storage arrays). Notable projects during this time include:',
    bullets: [
      'Corporate BC/DR implementation',
      'Exchange 2013 emergency implementation & migration from Exchange 2007',
      'Cisco UCS FI migration/swap',
    ],
  },
  {
    company: "St Joseph's | Candler Hospital System",
    position: 'Network Engineer III',
    location: 'Savannah, GA',
    dates: 'Mar 2018 – Nov 2018',
    summary:
      'Responsible for maintaining and planning enterprise infrastructure projects and implementing enterprise hardware and software lifecycle policies. Maintained a variety of enterprise storage arrays and worked with vendors to plan future expansions to ensure capacity for ongoing and future data needs. Aided in maintenance of the company VMware Horizon View environment, including planning upgrades to vSphere and Horizon and future hardware purchases to support company growth. Upgraded aging RightFax infrastructure to the latest supported version. Found efficiency improvements to department workflows, including replacing the company imaging system and giving analysts the tools and education to take a more hands-on role in maintaining their application servers to offset department labor shortages.',
  },
  {
    company: 'Memorial Health University Medical Center',
    position: 'Sr Systems Engineer',
    location: 'Savannah, GA',
    dates: 'Jan 2014 – Mar 2018',
    summary:
      'Responsible for VMware vSphere infrastructure maintenance, troubleshooting and hardware maintenance, ensuring high availability of Memorial’s virtual infrastructure. Maintained the IBM Tivoli Storage Manager backup system, including implementing an HP StoreOnce virtual tape library for significantly faster backup and recovery. Implemented Veeam Backup & Replication to back up over 700 virtual machines bi-monthly to HP StoreOnce. Implemented and maintained Windows servers for many products and led planning and implementation of numerous infrastructure projects. Key engineer in the go-live of Memorial’s Office 365 Exchange migration from Novell GroupWise, taking a lead role in administering the new Exchange Online environment. Planned and executed Memorial’s disaster recovery environment, ensuring resources were allocated from a cold site to recover 75% of high-priority systems within 48 hours of a disaster declaration.',
  },
  {
    company: 'Memorial Health University Medical Center',
    position: 'Systems Engineer',
    location: 'Savannah, GA',
    dates: 'Jul 2012 – Jan 2014',
    summary:
      'Maintained VMware vSphere infrastructure, including host updates, troubleshooting and hardware maintenance, ensuring high availability for over 700 virtual servers. Implemented and supported Windows servers for many products and provided guidance in planning numerous infrastructure projects.',
  },
  {
    company: 'The Home Depot Store Support Center',
    position: 'IT Intern',
    location: 'Vinings, GA',
    dates: 'Summer 2011',
    summary:
      'Maintained VMware View infrastructure, including image updates, troubleshooting thin client issues, and consulting with end users to streamline workflow and support. Worked with AppSense User Virtualization to develop a secure portable laptop for disaster recovery scenarios so customer service could continue unhindered. Worked on numerous teams developing future solutions to support Home Depot’s growth.',
  },
];

export interface Project {
  name: string;
  role: string;
  dates: string;
  description: string;
  bullets?: string[];
}

export const PROJECTS: Project[] = [
  {
    name: 'Microsoft 365 Migration & Implementation',
    role: 'Key Contributor, Team & Project Manager',
    dates: '2022 – Present',
    description: 'Broken into several smaller projects so the company could adapt comfortably:',
    bullets: [
      '2021 — Skype for Business / Office Communicator → Microsoft Teams',
      '2022 — Exchange 2019 → Exchange Online',
      '2023 — MS Office 2013/2016 → Microsoft 365 Apps for Enterprise',
      '2023 — Network home directories → OneDrive for Business',
      '2024 — SharePoint 2019 → SharePoint Online',
    ],
  },
  {
    name: 'Intune Implementation',
    role: 'Key Contributor, Team & Project Manager',
    dates: '2023 – 2025',
    description:
      'Planned and guided the implementation of Microsoft Intune for desktop and mobile device management across the company’s 2,500+ devices. Led the team in developing all configuration and compliance policies for iOS, Android, Mac and Windows devices, and assisted in migrating desktop imaging from SCCM to Intune / Windows Autopilot.',
  },
  {
    name: 'Disaster Recovery & Business Continuity',
    role: 'Key Contributor & Project Manager',
    dates: 'Feb 2018 – Jun 2018',
    description:
      'Moved the company’s disaster recovery and business continuity plan from a manual process that took several days to an orchestrated recovery with Veeam that could be fully brought up within a single day.',
  },
];

export const SKILLS: { name: string; description: string }[] = [
  {
    name: 'Organizational Leadership',
    description:
      'Extensive experience leading organizations, from community groups to business departments. Proficient in public speaking, mentoring, and coordinating people and events.',
  },
  {
    name: 'Communications Strategy',
    description: 'Highly effective at translating complex technical information into plain terms for diverse audiences.',
  },
  {
    name: 'Team Building & Development',
    description: 'Proven ability to build and develop teams across many environments and situations.',
  },
  {
    name: 'Technical Leadership',
    description:
      'Expertise in cloud computing, virtualization and containerization, Windows and Linux server, and scripting (PowerShell & Bash).',
  },
];

export const RECOGNITION: { award: string; organization: string; year: string; summary: string }[] = [
  {
    award: 'Living Our Values Award',
    organization: 'CareCentrix Inc',
    year: '2023',
    summary:
      'CareCentrix’s highest form of recognition, honoring team members who demonstrate exceptional performance and embody the company’s core values in their daily work.',
  },
  {
    award: 'Office of the CTO Award',
    organization: 'CareCentrix Inc',
    year: 'Q4 2018',
    summary: 'Awarded to one individual for outstanding contributions to the department.',
  },
];

export const EDUCATION: { degree: string; school: string; dates: string; notes?: string[] }[] = [
  {
    degree: 'Master of Business Administration, Management Information Systems',
    school: 'University of Arizona Global Campus',
    dates: '2016 – 2017',
    notes: ['Summa cum laude'],
  },
  {
    degree: 'Bachelor of Science, Information Technology — Network Administration & Telecommunications',
    school: 'Georgia Southern University',
    dates: '2008 – 2012',
  },
];

export const ASSOCIATIONS: { organization: string; role: string; dates: string; url?: string; summary: string }[] = [
  {
    organization: 'Believers Church, Sylvania GA',
    role: 'Volunteer — Production Team Lead',
    dates: '2019 – Present',
    url: 'https://www.bchurch.org/',
    summary:
      'Built and organized the team that produces the church’s weekly services. Oversees scheduling, training, and the music and broadcast platforms for online and in-person services.',
  },
  {
    organization: 'Believers Church, Sylvania GA',
    role: 'Board Member — Trustee',
    dates: '2018 – Present',
    url: 'https://www.bchurch.org/',
    summary: 'Oversight of the organization’s financial operations, including budgeting, financial reporting, and financial policy.',
  },
];

export const INTERESTS: string[] = [
  'Technology (automation, technology development, machine learning)',
  'Business (business analysis, business intelligence, business process management)',
  'Team development (leadership, team building, team management)',
  'Home automation & homelab (smart home, home security, home entertainment)',
  'Outdoors (boating, fishing, hiking, scuba diving)',
  'Music (music production, live event broadcasting)',
  'Travel (international travel, travel planning, travel photography)',
];

export const RESUME_LINKS: { label: string; href: string }[] = [
  { label: 'Happy Homes Property Management Group — personal property management company', href: 'https://www.happyhomespmg.com' },
];
