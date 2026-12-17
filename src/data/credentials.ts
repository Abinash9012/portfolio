export type CredentialCategory =
  | 'education'
  | 'training'
  | 'certification'
  | 'learning';

export type CredentialStatus =
  | 'completed'
  | 'in-progress';

export type Credential = {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  status: CredentialStatus;
  period?: string;
  description: string;
  skills: string[];
  topics?: {
    title: string;
    description: string;
  }[];
  verificationUrl?: string;
};

export const credentials: Credential[] = [
  // ==========================================
  // EDUCATION
  // ==========================================

  {
    id: 'btech-cse',
    title: 'Bachelor of Technology',
    issuer: 'KMBB College of Engineering & Technology',
    category: 'education',
    status: 'completed',
    period: '2021 – 2025',

    description:
      'Bachelor of Technology in Computer Science and Engineering.',

    skills: [
      'Computer Networks',
      'Operating Systems',
      'Computer Science Fundamentals',
    ],

    topics: [
      {
        title: 'Computer Networks',
        description:
          'Network architectures, communication protocols and data transmission fundamentals.',
      },
      {
        title: 'Operating Systems',
        description:
          'Process management, memory management and operating system fundamentals.',
      },
      {
        title: 'Computer Architecture',
        description:
          'Computer organization, processor architecture and memory systems.',
      },
    ],
  },

  // ==========================================
  // TECHNICAL TRAINING
  // ==========================================

  {
    id: 'ccna-training',
    title: 'CCNA Training',
    issuer:
      'Central Tool Room & Training Centre, Bhubaneswar',
    category: 'training',
    status: 'completed',
    period: '2025 – 2026',

    description:
      'Completed CCNA training covering networking fundamentals, routing, switching, IP services and network security.',

    skills: [
      'Routing & Switching',
      'VLANs',
      'OSPF',
      'Subnetting',
      'IP Services',
      'Network Security',
      'Cisco IOS',
    ],

    topics: [
      {
        title: 'Network Fundamentals',
        description:
          'OSI and TCP/IP models, IPv4 addressing, subnetting and network devices.',
      },
      {
        title: 'Network Access',
        description:
          'VLANs, trunking, spanning tree and Layer 2 switching.',
      },
      {
        title: 'IP Connectivity',
        description:
          'Static routing, dynamic routing, OSPF and routing tables.',
      },
      {
        title: 'IP Services',
        description:
          'DHCP, DNS, NAT, PAT and network management fundamentals.',
      },
      {
        title: 'Security Fundamentals',
        description:
          'Access control lists, secure remote access and network security concepts.',
      },
      {
        title: 'Practical Networking',
        description:
          'Cisco IOS configuration, Packet Tracer simulations and network troubleshooting.',
      },
    ],
  },

  // ==========================================
  // PROFESSIONAL LEARNING
  // ==========================================

  {
    id: 'google-cloud-arcade',
    title: 'Google Cloud Arcade',
    issuer: 'Google Cloud',
    category: 'learning',
    status: 'in-progress',

    description:
      'Cloud learning through guided labs and practical learning activities.',

    skills: [
      'Cloud Fundamentals',
      'Google Cloud',
      'Cloud Infrastructure',
    ],

    topics: [
      {
        title: 'Cloud Fundamentals',
        description:
          'Introduction to cloud computing concepts and infrastructure.',
      },
      {
        title: 'Guided Cloud Labs',
        description:
          'Learning through guided exercises in Google Cloud environments.',
      },
    ],
  },
];