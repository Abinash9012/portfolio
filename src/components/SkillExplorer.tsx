import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillDetails } from '../data/skillDetails';
import { projects } from '../data/portfolio';
import { EASE } from './fx';

export default function SkillExplorer({
  skillName,
  onClose,
}: {
  skillName: string;
  onClose: () => void;
}) {
  const detail = skillDetails[skillName];
  const relatedProjects = projects.filter((project) =>
  detail?.projectIds?.includes(project.id)
);
  const [copyStatus, setCopyStatus] = useState('');

  if (!detail) return null;

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopyStatus(`Copied: ${command}`);
    } catch {
      setCopyStatus('Unable to copy command.');
    }
  }

  return (
    <motion.div
      className="as-skill-explorer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {/* Explorer header */}
      <div className="as-explorer-header">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#00D9FF]">
            TECHNICAL SKILL EXPLORER
          </p>

          <h3 className="mt-2 font-display text-3xl text-bone">
            {skillName}
          </h3>
        </div>

        <button
          type="button"
          className="as-explorer-close"
          onClick={onClose}
          aria-label="Close skill explorer"
        >
          ✕
        </button>
      </div>

      {/* Skill description */}
      <p className="mt-4 text-sm leading-relaxed text-mist">
        {detail.description}
      </p>

      <div className="as-explorer-divider" />

      {/* Practical applications */}
      <h4 className="as-explorer-label">
        Practical Applications
      </h4>

      <div className="as-explorer-applications">
        {detail.applications.map((application) => (
          <div
            key={application}
            className="as-explorer-application"
          >
            <span
              aria-hidden="true"
              className="text-[#00D9FF]"
            >
              ✓
            </span>

            <span>{application}</span>
          </div>
        ))}
      </div>

      {/* Command references */}
      {detail.commands && detail.commands.length > 0 && (
        <>
          <div className="as-explorer-divider" />

          <h4 className="as-explorer-label">
            Relevant CLI Commands
          </h4>

          <div className="as-explorer-terminal">
            <div className="as-explorer-terminal-header">
              <span className="text-[#46E3A8]">●</span>
              <span>COMMAND REFERENCE</span>
            </div>

            {detail.commands.map((command) => (
              <div
                key={command}
                className="as-explorer-command"
              >
                <code>{command}</code>

                <button
                  type="button"
                  onClick={() => copyCommand(command)}
                  className="as-explorer-copy"
                  aria-label={`Copy ${command}`}
                >
                  {copyStatus === `Copied: ${command}`
                    ? 'Copied'
                    : 'Copy'}
                </button>
              </div>
            ))}
          </div>

          <p
            className="mt-2 text-[11px] text-mist"
            role="status"
          >
            {copyStatus ||
              'Command references for relevant devices and operating systems.'}
          </p>
        </>
      )}

      {/* Learning context */}
      <div className="as-explorer-divider" />

      <h4 className="as-explorer-label">
        Learning & Practical Context
      </h4>

      <div className="as-explorer-context">
        <span
          aria-hidden="true"
          className="as-explorer-context-icon"
        >
          &gt;_
        </span>

        <div>
          <p className="text-sm font-semibold text-bone">
            {detail.context}
          </p>

          <p className="mt-1 text-xs text-mist">
            Training, technical learning and lab practice
          </p>
        </div>
      </div>
      {/* Related project evidence */}
{relatedProjects.length > 0 && (
  <>
    <div className="as-explorer-divider" />

    <h4 className="as-explorer-label">
      Related Project Evidence
    </h4>

    <p className="mb-4 text-xs leading-relaxed text-mist">
      Explore networking projects associated with
      this technical skill.
    </p>

    <div className="as-evidence-grid">
      {relatedProjects.map((project) => (
        <article
          key={project.id}
          className="as-evidence-card"
        >
          {/* Original project screenshot */}
          {project.gallery?.[0] && (
            <div className="as-evidence-image">
              <img
                src={project.gallery[0].src}
                alt={project.gallery[0].caption}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}

          <div className="as-evidence-content">

            {/* Project implementation status */}
            <span className="as-evidence-status">
              {project.architecture?.status ??
                'Project Documentation'}
            </span>

            <h5 className="mt-3 text-sm font-semibold leading-relaxed text-bone">
              {project.title}
            </h5>

            <p className="mt-2 text-xs leading-relaxed text-mist">
              {project.logline}
            </p>

            {/* Associated technologies */}
            <div className="as-evidence-technologies">
              {project.stack.slice(0, 4).map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            {/* GitHub repository */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="as-evidence-link"
              >
                View Project Repository
                <span aria-hidden="true">↗</span>
              </a>
            )}

          </div>
        </article>
      ))}
    </div>
  </>
)}
    </motion.div>
  );
}