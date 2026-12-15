import { useState } from 'react';
import type { Project } from '../data/portfolio';

type NetworkNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  detail: string;
};

type Topology = {
  nodes: NetworkNode[];
  links: [string, string][];
};

const topologies: Record<string, Topology> = {
  'ccn-campus-network': {
    nodes: [
      {
        id: 'main',
        label: 'Main Campus',
        x: 200,
        y: 55,
        detail: 'Central campus network infrastructure.',
      },
      {
        id: 'sub1',
        label: 'Sub-Campus 1',
        x: 90,
        y: 175,
        detail: 'Network infrastructure for the first sub-campus.',
      },
      {
        id: 'sub2',
        label: 'Sub-Campus 2',
        x: 310,
        y: 175,
        detail: 'Network infrastructure for the second sub-campus.',
      },
    ],
    links: [
      ['main', 'sub1'],
      ['main', 'sub2'],
    ],
  },

  'multi-site-enterprise': {
    nodes: [
      {
        id: 'hq',
        label: 'HQ Router',
        x: 90,
        y: 55,
        detail: 'Headquarters routing and network connectivity.',
      },
      {
        id: 'branch',
        label: 'Branch Router',
        x: 310,
        y: 55,
        detail: 'Branch network routing and connectivity.',
      },
      {
        id: 'hq-lan',
        label: 'HQ LAN',
        x: 90,
        y: 175,
        detail: 'Headquarters VLANs and local network devices.',
      },
      {
        id: 'branch-lan',
        label: 'Branch LAN',
        x: 310,
        y: 175,
        detail: 'Branch VLANs and local network devices.',
      },
    ],
    links: [
      ['hq', 'branch'],
      ['hq', 'hq-lan'],
      ['branch', 'branch-lan'],
    ],
  },

  'five-floor-enterprise': {
    nodes: [
      {
        id: 'core',
        label: 'Enterprise Core',
        x: 200,
        y: 45,
        detail: 'Conceptual central network connectivity.',
      },
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `floor-${i + 1}`,
        label: `Floor ${i + 1}`,
        x: 48 + i * 76,
        y: 180,
        detail: `Floor ${i + 1} departmental network segment.`,
      })),
    ],
    links: [
      ['core', 'floor-1'],
      ['core', 'floor-2'],
      ['core', 'floor-3'],
      ['core', 'floor-4'],
      ['core', 'floor-5'],
    ],
  },
};

export default function NetworkTopology({
  project,
}: {
  project: Project;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const topology = topologies[project.id];

  if (!topology) return null;

  const activeNode = topology.nodes.find(
    (node) => node.id === selected
  );

  return (
    <div className="as-topology">
      <div className="mb-4">
        <p className="text-xs font-bold tracking-widest text-[#00D9FF]">
          NETWORK ARCHITECTURE
        </p>

        <p className="mt-2 text-xs text-mist">
          Select a network node to explore its role.
        </p>
      </div>

      <svg
        viewBox="0 0 400 230"
        className="w-full"
        role="group"
        aria-label={`${project.title} conceptual topology`}
      >
        {topology.links.map(([from, to]) => {
          const a = topology.nodes.find(
            (node) => node.id === from
          )!;

          const b = topology.nodes.find(
            (node) => node.id === to
          )!;

          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={`as-network-link ${
                selected === from || selected === to
                  ? 'as-link-active'
                  : ''
              }`}
            />
          );
        })}

        {topology.nodes.map((node) => (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y})`}
            className={`as-network-node ${
              selected === node.id ? 'as-node-active' : ''
            }`}
            role="button"
            tabIndex={0}
            aria-label={node.label}
            aria-pressed={selected === node.id}
            onClick={() => setSelected(node.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelected(node.id);
              }
            }}
          >
            <rect
              x="-32"
              y="-18"
              width="64"
              height="36"
              rx="8"
            />

            <circle cx="-15" cy="0" r="3" />
            <circle cx="-5" cy="0" r="3" />
            <circle cx="5" cy="0" r="3" />
            <circle cx="15" cy="0" r="3" />

            <text
              y="33"
              textAnchor="middle"
              fontSize="9"
              fill="#B6D8F5"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="as-node-details" aria-live="polite">
        <p className="font-semibold text-[#00D9FF]">
          {activeNode?.label ?? 'Network Overview'}
        </p>

        <p className="mt-2 text-sm text-mist">
          {activeNode?.detail ??
            'Select any node to view its network role.'}
        </p>
      </div>

      <p className="mt-3 text-[10px] text-mist">
        Conceptual architecture — see the project gallery
        for the actual Packet Tracer topology.
      </p>
    </div>
  );
}