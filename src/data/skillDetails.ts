export type SkillDetail = {
  description: string;
  applications: string[];
  commands?: string[];
  projectIds?: string[];
  context: string;
};

export const skillDetails: Record<string, SkillDetail> = {
  'TCP/IP': {
    description:
      'Core protocol suite used for communication across interconnected networks.',
    applications: [
      'IP addressing',
      'Network communication',
      'Connectivity troubleshooting',
    ],
    commands: [
      'ping',
      'tracert',
      'ipconfig /all',
    ],
    context: 'Networking fundamentals',
  },

  'Routing & Switching': {
    description:
      'Forwarding traffic within local networks and between different IP networks.',
    applications: [
      'LAN connectivity',
      'Network segmentation',
      'Inter-network communication',
    ],
    commands: [
      'show ip route',
      'show mac address-table',
      'show ip interface brief',
    ],
    projectIds: [
      'ccn-campus-network',
      'multi-site-enterprise',
    ],
    context: 'CCNA training and network simulations',
  },

  'LAN / WAN': {
    description:
      'Connecting local devices and geographically separated networks.',
    applications: [
      'Campus connectivity',
      'Enterprise networks',
      'HQ and branch communication',
    ],
    projectIds: [
      'ccn-campus-network',
      'multi-site-enterprise',
    ],
    context: 'Network design projects',
  },

  'VLANs': {
    description:
      'Logical segmentation of switched networks into separate broadcast domains.',
    applications: [
      'Departmental segmentation',
      'Broadcast domain management',
      'Logical network organization',
    ],
    commands: [
      'show vlan brief',
      'show interfaces trunk',
    ],
    projectIds: [
      'ccn-campus-network',
      'multi-site-enterprise',
      'five-floor-enterprise',
    ],
    context: 'Packet Tracer projects',
  },

  'Ethernet': {
    description:
      'Wired networking technology for communication over local networks.',
    applications: [
      'Switch connectivity',
      'Frame forwarding',
      'Physical interface troubleshooting',
    ],
    commands: [
      'show interfaces',
      'show interfaces status',
    ],
    context: 'Networking fundamentals',
  },

  'DHCP': {
    description:
      'Automatic assignment of IP addresses and network parameters to clients.',
    applications: [
      'Automatic IP allocation',
      'Centralized address management',
      'Client network configuration',
    ],
    commands: [
      'show ip dhcp binding',
      'show ip dhcp pool',
    ],
    projectIds: [
      'multi-site-enterprise',
      'five-floor-enterprise',
    ],
    context: 'Enterprise network simulations and design',
  },

  'DNS': {
    description:
      'Resolution of domain names into IP addresses and other DNS records.',
    applications: [
      'Name resolution',
      'Network service access',
      'DNS troubleshooting',
    ],
    commands: [
      'nslookup',
      'ipconfig /displaydns',
      'ipconfig /flushdns',
    ],
    context: 'Networking fundamentals',
  },

  'FTP': {
    description:
      'Protocol for transferring files between networked systems.',
    applications: [
      'File transfer',
      'Network service testing',
      'Understanding client-server communication',
    ],
    context: 'Networking fundamentals',
  },

  'OSPF': {
    description:
      'Link-state interior routing protocol for dynamic route calculation.',
    applications: [
      'Dynamic routing',
      'Route advertisement',
      'Enterprise network connectivity',
    ],
    commands: [
      'show ip ospf neighbor',
      'show ip route ospf',
      'show ip ospf interface',
    ],
    projectIds: [
      'multi-site-enterprise',
    ],
    context: 'Enterprise network simulation',
  },

  'STP / RSTP': {
    description:
      'Layer 2 protocols that prevent switching loops in redundant networks.',
    applications: [
      'Loop prevention',
      'Redundant switch connections',
      'Root bridge selection',
    ],
    commands: [
      'show spanning-tree',
      'show spanning-tree root',
    ],
    context: 'Packet Tracer lab practice',
  },

  'EtherChannel': {
    description:
      'Combining multiple physical Ethernet links into one logical link.',
    applications: [
      'Link aggregation',
      'Link redundancy',
      'Increased aggregate bandwidth',
    ],
    commands: [
      'show etherchannel summary',
      'show lacp neighbor',
    ],
    context: 'LACP lab practice',
  },

  'HSRP': {
    description:
      'Cisco first-hop redundancy protocol providing a virtual default gateway.',
    applications: [
      'Gateway redundancy',
      'Active and standby gateway roles',
      'Network availability',
    ],
    commands: [
      'show standby brief',
      'show standby',
    ],
    context: 'Packet Tracer lab practice',
  },

  'Inter-VLAN Routing': {
    description:
      'Layer 3 communication between separate VLANs.',
    applications: [
      'Departmental connectivity',
      'Multilayer switching',
      'Router-on-a-stick architecture',
    ],
    commands: [
      'show ip route',
      'show ip interface brief',
      'show interfaces trunk',
    ],
    projectIds: [
      'multi-site-enterprise',
    ],
    context: 'Enterprise network simulation',
  },

  'Subnetting': {
    description:
      'Dividing IP address space into smaller logical networks.',
    applications: [
      'IP address planning',
      'Subnet mask calculation',
      'Efficient address allocation',
    ],
    context: 'CCNA networking fundamentals',
  },

  'Firewalls': {
    description:
      'Security controls that permit or restrict network traffic according to rules.',
    applications: [
      'Traffic filtering',
      'Network access control',
      'Defensive security',
    ],
    context: 'Network security fundamentals',
  },

  'Cybersecurity Fundamentals': {
    description:
      'Foundational principles for protecting systems, networks and information.',
    applications: [
      'Access control',
      'Security awareness',
      'Defensive network security',
    ],
    context: 'Foundational knowledge',
  },

  'Network Troubleshooting': {
    description:
      'Systematic identification and isolation of network connectivity problems.',
    applications: [
      'Connectivity testing',
      'Interface status verification',
      'Routing and VLAN troubleshooting',
    ],
    commands: [
      'ping',
      'traceroute',
      'show ip interface brief',
      'show ip route',
    ],
    context: 'Networking lab practice',
  },

  'Access Control Lists': {
    description:
      'Ordered rules that permit or deny matching network traffic.',
    applications: [
      'Traffic filtering',
      'Network access restrictions',
      'Policy enforcement',
    ],
    commands: [
      'show access-lists',
      'show ip interface',
    ],
    projectIds: [
      'multi-site-enterprise',
    ],
    context: 'Enterprise network simulation',
  },

  'SSH': {
    description:
      'Encrypted protocol for secure remote system and device administration.',
    applications: [
      'Remote device management',
      'Secure terminal access',
      'Linux administration',
    ],
    commands: [
      'ssh user@host',
      'show ip ssh',
    ],
    projectIds: [
      'multi-site-enterprise',
    ],
    context: 'Network configuration and lab practice',
  },

  'NAT / PAT': {
    description:
      'Translation of network addresses and, with PAT, transport-layer ports.',
    applications: [
      'Private-to-public address translation',
      'Public IP address conservation',
      'External network connectivity',
    ],
    commands: [
      'show ip nat translations',
      'show ip nat statistics',
    ],
    projectIds: [
      'multi-site-enterprise',
    ],
    context: 'Enterprise network simulation',
  },

  'Windows OS': {
    description:
      'Windows operating system configuration and troubleshooting fundamentals.',
    applications: [
      'Network adapter configuration',
      'Firewall rule management',
      'System diagnostics',
    ],
    commands: [
      'ipconfig /all',
      'netstat -ano',
      'Get-NetFirewallRule',
    ],
    context: 'System and network troubleshooting practice',
  },

  'Ubuntu Linux': {
    description:
      'Linux operating system and command-line administration fundamentals.',
    applications: [
      'File and directory management',
      'Network configuration inspection',
      'Service troubleshooting',
    ],
    commands: [
      'ip addr',
      'ip route',
      'ss -tuln',
      'systemctl status',
    ],
    context: 'Linux lab environment',
  },

  'Active Directory': {
    description:
      'Microsoft directory service for centralized identity and resource management.',
    applications: [
      'User and group management',
      'Domain authentication',
      'Centralized administration',
    ],
    context: 'Foundational knowledge',
  },

  'System Troubleshooting': {
    description:
      'Identification and diagnosis of operating system and service-related problems.',
    applications: [
      'Service status inspection',
      'Network configuration checks',
      'System connectivity diagnosis',
    ],
    context: 'Technical troubleshooting practice',
  },

  'Cisco Packet Tracer': {
    description:
      'Network simulation platform for designing and configuring virtual networks.',
    applications: [
      'Cisco CLI practice',
      'Network topology design',
      'Routing and switching simulations',
    ],
    projectIds: [
      'ccn-campus-network',
      'multi-site-enterprise',
      'five-floor-enterprise',
    ],
    context: 'Networking projects and practical labs',
  },

  'PuTTY': {
    description:
      'Terminal client for remote access using protocols such as SSH.',
    applications: [
      'Remote CLI access',
      'Network device administration',
      'Terminal sessions',
    ],
    context: 'Networking tool familiarity',
  },

  'EVE-NG': {
    description:
      'Virtual network emulation environment for infrastructure lab practice.',
    applications: [
      'Virtual network labs',
      'Network device image management',
      'Multi-vendor lab environments',
    ],
    context: 'Lab setup and troubleshooting practice',
  },

  'VMware Workstation': {
    description:
      'Desktop virtualization platform for running virtual machines.',
    applications: [
      'Virtual machine management',
      'Virtual network adapters',
      'Network lab environments',
    ],
    context: 'Virtual networking lab setup',
  },

  'Google Cloud Basics': {
    description:
      'Foundational understanding of cloud computing and Google Cloud services.',
    applications: [
      'Cloud computing concepts',
      'Cloud infrastructure fundamentals',
      'Guided learning labs',
    ],
    context: 'Google Cloud learning activities',
  },
};