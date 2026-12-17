import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  credentials,
  type CredentialCategory,
} from '../data/credentials';

const categoryLabels: Record<CredentialCategory, string> = {
  education: 'Education',
  training: 'Technical Training',
  certification: 'Certification',
  learning: 'Professional Learning',
};

const categoryIcons: Record<CredentialCategory, string> = {
  education: 'ED',
  training: 'TR',
  certification: 'CE',
  learning: 'PL',
};
function getVerificationUrl(value?: string) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === 'https:'
      ? url.href
      : null;
  } catch {
    return null;
  }
}
export default function CredentialCards() {
const [expandedId, setExpandedId] =
  useState<string | null>(null);

const reducedMotion = useReducedMotion();
  return (
    <div className="as-credentials-grid">
      {credentials.map((credential, index) => (
        <motion.article
          key={credential.id}
          className="as-credential-card"
          initial={
  reducedMotion
    ? false
    : { opacity: 0, y: 20 }
}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.45,
            delay: index * 0.08,
          }}
        >
          {/* Category and status */}
          <div className="as-credential-top">
            <span
              className="as-credential-icon"
              aria-hidden="true"
            >
              {categoryIcons[credential.category]}
            </span>

            <span
              className={`as-credential-status ${
                credential.status === 'completed'
                  ? 'as-credential-completed'
                  : 'as-credential-progress'
              }`}
            >
              {credential.status === 'completed'
                ? '✓ Completed'
                : 'In Progress'}
            </span>
          </div>

          {/* Credential information */}
          <p className="as-credential-category">
            {categoryLabels[credential.category]}
          </p>

          <h3 className="as-credential-title">
            {credential.title}
          </h3>

          <p className="as-credential-issuer">
            {credential.issuer}
          </p>

          {credential.period && (
            <p className="as-credential-period">
              {credential.period}
            </p>
          )}

          <div className="as-credential-divider" />

          <p className="as-credential-description">
            {credential.description}
          </p>

          {/* Relevant skills */}
          <div className="as-credential-skills">
            {credential.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          {/* Expandable learning details */}
{credential.topics && credential.topics.length > 0 && (
  <>
    <button
      type="button"
      className="as-credential-expand"
      aria-expanded={expandedId === credential.id}
      aria-controls={`credential-details-${credential.id}`}
      onClick={() =>
        setExpandedId((current) =>
          current === credential.id
            ? null
            : credential.id
        )
      }
    >
      <span>
        {expandedId === credential.id
          ? 'Hide Learning Details'
          : 'Explore Learning Details'}
      </span>

      <span
        className={`as-credential-chevron ${
          expandedId === credential.id
            ? 'as-credential-chevron-open'
            : ''
        }`}
        aria-hidden="true"
      >
        ⌄
      </span>
    </button>

    <div id={`credential-details-${credential.id}`}>
      <AnimatePresence initial={false}>
        {expandedId === credential.id && (
          <motion.div
            className="as-credential-details"
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: 'auto',
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
            }}
          >
            <p className="as-credential-details-label">
              Learning Areas
            </p>

            {credential.topics.map((topic, index) => (
              <div
                key={topic.title}
                className="as-credential-topic"
              >
                <span className="as-credential-topic-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h4>{topic.title}</h4>
                  <p>{topic.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </>
)}
{/* Official public credential verification */}
{getVerificationUrl(credential.verificationUrl) && (
  <a
    href={getVerificationUrl(credential.verificationUrl)!}
    target="_blank"
    rel="noopener noreferrer"
    referrerPolicy="no-referrer"
    className="as-credential-verify"
  >
    <span className="as-credential-verify-icon">
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </span>

    <span>Verify Credential</span>

    <span
      className="as-credential-verify-arrow"
      aria-hidden="true"
    >
      ↗
    </span>
  </a>
)}
        </motion.article>
      ))}
    </div>
  );
}