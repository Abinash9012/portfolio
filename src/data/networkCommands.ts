export type CLICommand = {
  command: string;
  purpose: string;
  mode: 'configuration' | 'verification';
};

const switching: CLICommand[] = [
  {
    command: 'vlan <vlan-id>',
    purpose: 'Create a VLAN for logical network segmentation.',
    mode: 'configuration',
  },
  {
    command: 'switchport mode access',
    purpose: 'Configure a switch interface as an access port.',
    mode: 'configuration',
  },
  {
    command: 'switchport access vlan <vlan-id>',
    purpose: 'Assign an access port to a specific VLAN.',
    mode: 'configuration',
  },
  {
    command: 'switchport mode trunk',
    purpose: 'Allow multiple VLANs across a switch link.',
    mode: 'configuration',
  },
  {
    command: 'show vlan brief',
    purpose: 'Inspect VLANs and their assigned access ports.',
    mode: 'verification',
  },
  {
    command: 'show interfaces trunk',
    purpose: 'Verify trunk ports and allowed VLANs.',
    mode: 'verification',
  },
  {
    command: 'show mac address-table',
    purpose: 'Inspect dynamically learned MAC addresses.',
    mode: 'verification',
  },
];

const routing: CLICommand[] = [
  {
    command: 'ip routing',
    purpose: 'Enable Layer 3 routing on a supported multilayer switch.',
    mode: 'configuration',
  },
  {
    command: 'show ip route',
    purpose: 'Inspect the routing table and learned routes.',
    mode: 'verification',
  },
  {
    command: 'show ip interface brief',
    purpose: 'Check interface IP addresses and operational status.',
    mode: 'verification',
  },
  {
    command: 'ping <destination-ip>',
    purpose: 'Test IP connectivity to a destination.',
    mode: 'verification',
  },
  {
    command: 'traceroute <destination-ip>',
    purpose: 'Identify the Layer 3 path to a destination.',
    mode: 'verification',
  },
];

const dhcp: CLICommand[] = [
  {
    command: 'ip dhcp pool <pool-name>',
    purpose: 'Create a DHCP address allocation pool.',
    mode: 'configuration',
  },
  {
    command: 'network <network-address> <subnet-mask>',
    purpose: 'Define the subnet within DHCP pool configuration mode.',
    mode: 'configuration',
  },
  {
    command: 'default-router <gateway-ip>',
    purpose: 'Specify the default gateway for DHCP clients.',
    mode: 'configuration',
  },
  {
    command: 'show ip dhcp binding',
    purpose: 'Inspect IP addresses assigned by the IOS DHCP server.',
    mode: 'verification',
  },
  {
    command: 'show ip dhcp pool',
    purpose: 'Inspect DHCP pool utilization and available addresses.',
    mode: 'verification',
  },
];

const ospf: CLICommand[] = [
  {
    command: 'router ospf <process-id>',
    purpose: 'Create or enter an OSPF routing process.',
    mode: 'configuration',
  },
  {
    command: 'network <network> <wildcard> area <area-id>',
    purpose: 'Enable OSPF on matching interfaces within an area.',
    mode: 'configuration',
  },
  {
    command: 'show ip ospf neighbor',
    purpose: 'Inspect OSPF neighbor relationships.',
    mode: 'verification',
  },
  {
    command: 'show ip route ospf',
    purpose: 'Inspect routes learned through OSPF.',
    mode: 'verification',
  },
];

const security: CLICommand[] = [
  {
    command: 'ip ssh version 2',
    purpose: 'Enable SSH version 2 on a supported IOS device.',
    mode: 'configuration',
  },
  {
    command: 'ip access-group <acl-id> in',
    purpose: 'Apply an existing ACL to inbound interface traffic.',
    mode: 'configuration',
  },
  {
    command: 'ip nat inside',
    purpose: 'Identify an internal NAT interface.',
    mode: 'configuration',
  },
  {
    command: 'ip nat outside',
    purpose: 'Identify an external NAT interface.',
    mode: 'configuration',
  },
  {
    command: 'ip nat inside source list <acl-id> interface <interface> overload',
    purpose: 'Configure PAT using an external interface address.',
    mode: 'configuration',
  },
  {
    command: 'show ip ssh',
    purpose: 'Inspect SSH service settings.',
    mode: 'verification',
  },
  {
    command: 'show access-lists',
    purpose: 'Inspect configured ACL rules and match counters.',
    mode: 'verification',
  },
  {
    command: 'show ip nat translations',
    purpose: 'Inspect active NAT and PAT translations.',
    mode: 'verification',
  },
  {
    command: 'show ip nat statistics',
    purpose: 'Inspect NAT utilization and translation statistics.',
    mode: 'verification',
  },
];

export const networkCommands: Record<string, CLICommand[]> = {
  'ccn-campus-network': [
    ...switching,
    ...routing,
  ],

  'multi-site-enterprise': [
    ...switching,
    ...routing,
    ...dhcp,
    ...ospf,
    ...security,
  ],

  'five-floor-enterprise': [
    ...switching,
    ...dhcp,
    ...routing,
  ],
};