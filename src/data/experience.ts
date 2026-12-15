/**
 * Work history for /experience. The published résumé lives at
 * resume.andrewamason.tech (the "Experience" menu item); this page is the
 * on-site copy. Items marked TODO in PUNCH_LIST.md still need real values.
 */
export interface Role {
  title: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
}

export const EXPERIENCE: Role[] = [
  {
    title: 'IT Infrastructure Manager',
    company: 'Citrin Cooperman',
    location: 'Remote',
    dates: '2024 – Present',
    summary:
      "Lead IT infrastructure operations for one of the largest U.S. accounting and advisory firms, spanning AWS, Microsoft 365 / Azure, and VMware environments. Manage a team of [X] engineers responsible for hybrid cloud architecture, virtualization, identity (Entra ID / M365), endpoint, and core infrastructure services. Drive infrastructure integration during the firm's growth and M&A cycle — onboarding acquired firms into Citrin Cooperman's identity, network, and cloud environments. Own infrastructure reliability, cost discipline, and security posture for the IT organization.",
  },
  {
    title: '[Most Recent CareCentrix Title]',
    company: 'CareCentrix',
    location: 'Remote',
    dates: '2018 – 2024',
    summary:
      "Spent 6.5 years building and operating the core infrastructure powering a national home health benefits platform. Designed and ran hybrid VMware and AWS environments supporting the company's applications and internal users against tight HIPAA compliance requirements. Led cloud migration initiatives, standardized Microsoft 365 and identity tooling, and contributed to hiring and mentoring across the systems and network teams. Recognized as a 2023 Living Our Values award recipient — CareCentrix's highest internal recognition — for leadership and impact.",
  },
  {
    title: 'Senior Systems Engineer',
    company: 'Memorial Health University Medical Center',
    location: 'Savannah, GA',
    dates: 'Jan 2014 – Mar 2018',
    summary:
      'Responsible for Tier 3 support and assisting Leads or other Systems Engineer team members in the installation, maintenance, documentation, security, backup, troubleshooting and support of all server systems. Worked closely with other IS Support Team Members demonstrating authoritative experience and knowledge with standard concepts, practices and procedures for system administration, acting with minimal supervision. Served as Office 365 Administrator.',
  },
  {
    title: 'Systems Engineer',
    company: 'Memorial Health University Medical Center',
    location: 'Savannah, GA',
    dates: 'Jul 2012 – Jan 2014',
    summary:
      "Responsible for Tier 3 support and assisting other IS team members in installation, maintenance, documentation, security, backup, troubleshooting, and support of all server systems. Worked closely with other team members to provide assistance in implementation of application software, diagnosis of semi-complicated system problems, and day-to-day maintenance of Memorial's application system hardware and OS environment.",
  },
  {
    title: 'Intern, Virtual Desktop Infrastructure',
    company: 'The Home Depot',
    location: 'Vinings, GA',
    dates: 'May 2011 – Aug 2011',
    summary:
      'Responsible for multiple VMware virtualization technologies involving server, desktop, and application virtualization. Projects ranged from preparing applications for virtualization to working on and observing automated floating virtual desktop pools. Configured and implemented AppSense Application Manager & Environment Manager configurations as well as AppSense server upgrades.',
  },
];
