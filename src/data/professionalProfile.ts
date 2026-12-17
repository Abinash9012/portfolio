export type CareerFocus = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export const professionalProfile = {
  fullName: 'Abinash Sarangi',

  headline: 'Networking & Systems Professional',

  careerStage: 'Entry-Level',

  availability: 'Open to Opportunities',

  summary:
    'Computer Science and Engineering graduate with completed CCNA training and a strong interest in computer networking, network infrastructure and system administration. Focused on developing practical skills through network simulations, device configuration and troubleshooting.',

  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'KMBB College of Engineering & Technology',
    period: '2021 – 2025',
  },

  training: {
    title: 'CCNA Training',
    institution: 'CTTC, Bhubaneswar',
    status: 'Completed',
  },

  preferredRoles: [
  'Junior Network Engineer',
  'Network Support Engineer',
  'NOC Engineer',
  'Junior System Administrator',
  'IT Infrastructure Support Engineer',
],

  professionalInterests: [
    'Enterprise Networking',
    'Network Infrastructure',
    'System Administration',
    'Network Security',
    'Network Troubleshooting',
  ],
};

export const careerFocus: CareerFocus[] = [
  {
    id: 'networking',
    title: 'Network Infrastructure',
    description:
      'Designing, configuring and troubleshooting network connectivity through practical lab environments.',
    skills: [
      'TCP/IP',
      'Routing & Switching',
      'VLANs',
      'OSPF',
      'Subnetting',
    ],
  },
  {
    id: 'security',
    title: 'Network Security',
    description:
      'Developing foundational knowledge of network access control, secure communication and traffic management.',
    skills: [
      'ACLs',
      'Firewalls',
      'SSH',
      'NAT / PAT',
    ],
  },
  {
    id: 'systems',
    title: 'System Administration',
    description:
      'Building foundational skills in operating systems, system configuration and infrastructure support.',
    skills: [
      'Windows',
      'Ubuntu Linux',
      'Active Directory',
      'System Troubleshooting',
    ],
  },
  {
    id: 'virtualization',
    title: 'Network Simulation & Virtualization',
    description:
      'Practising network configuration and infrastructure concepts using simulated and virtual lab environments.',
    skills: [
      'Cisco Packet Tracer',
      'EVE-NG',
      'VMware Workstation',
      'Cisco IOS',
    ],
  },
];