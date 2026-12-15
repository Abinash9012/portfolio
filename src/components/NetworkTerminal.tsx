import { useState } from 'react';
import { networkCommands } from '../data/networkCommands';
import type { Project } from '../data/portfolio';

export default function NetworkTerminal({
  project,
}: {
  project: Project;
}) {
  const [mode, setMode] = useState<
    'configuration' | 'verification'
  >('verification');

  const [selected, setSelected] = useState('');
  const [copied, setCopied] = useState(false);

  const commands = (
    networkCommands[project.id] ?? []
  ).filter((item) => item.mode === mode);

  const active = commands.find(
    (item) => item.command === selected
  );

  if (!commands.length) return null;

  async function copyCommand() {
    if (!active) return;

    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="as-cli-terminal">

      {/* Terminal header */}
      <div className="as-cli-header">
        <div className="flex items-center gap-2">
          <span className="as-cli-dot bg-[#FF5F57]" />
          <span className="as-cli-dot bg-[#FEBC2E]" />
          <span className="as-cli-dot bg-[#28C840]" />
        </div>

        <span className="text-xs text-mist">
          Cisco IOS — Command Explorer
        </span>
      </div>

      <div className="p-4 sm:p-6">

        {/* Mode selection */}
        <div className="mb-5 flex flex-wrap gap-2">
          {(['configuration', 'verification'] as const).map(
            (item) => (
              <button
                key={item}
                type="button"
                aria-pressed={mode === item}
                className={`as-cli-tab ${
                  mode === item ? 'as-cli-tab-active' : ''
                }`}
                onClick={() => {
                  setMode(item);
                  setSelected('');
                  setCopied(false);
                }}
              >
                {item === 'configuration'
                  ? 'Configuration'
                  : 'Verification'}
              </button>
            )
          )}
        </div>

        <p className="mb-3 text-xs text-mist">
          Select a command to explore its purpose.
        </p>

        {/* Command list */}
        <div className="as-cli-command-list">
          {commands.map((item) => (
            <button
              key={item.command}
              type="button"
              aria-pressed={selected === item.command}
              className={`as-cli-command ${
                selected === item.command
                  ? 'as-cli-command-active'
                  : ''
              }`}
              onClick={() => {
                setSelected(item.command);
                setCopied(false);
              }}
            >
              <span className="mr-2 text-[#00D9FF]">
                ›
              </span>
              {item.command}
            </button>
          ))}
        </div>

        {/* Command explanation */}
        <div
          className="as-cli-output"
          aria-live="polite"
        >
          <p className="mb-3 text-xs text-[#00D9FF]">
            AS-NETWORK / COMMAND REFERENCE
          </p>

          {active ? (
            <>
              <p className="break-words text-sm text-[#46E3A8]">
                {active.command}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-bone">
                {active.purpose}
              </p>

              <button
                type="button"
                className="as-cli-tab mt-5"
                onClick={copyCommand}
              >
                {copied ? 'Copied ✓' : 'Copy Command'}
              </button>
            </>
          ) : (
            <p className="text-sm text-mist">
              Waiting for command selection
              <span className="as-cli-cursor">_</span>
            </p>
          )}
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-mist">
          Educational Cisco IOS command references.
          Replace placeholders with actual network values.
          Configuration modes and prerequisites vary by command.
          No live device connection or simulated command output.
        </p>

      </div>
    </div>
  );
}