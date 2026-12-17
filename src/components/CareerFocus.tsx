import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  careerFocus,
  professionalProfile,
} from '../data/professionalProfile';

const focusIcons: Record<string, string> = {
  networking: 'NET',
  security: 'SEC',
  systems: 'SYS',
  virtualization: 'LAB',
};

export default function CareerFocus() {
  const [activeId, setActiveId] = useState(
    careerFocus[0].id
  );

  const reducedMotion = useReducedMotion();

  const activeFocus =
    careerFocus.find((item) => item.id === activeId)
    ?? careerFocus[0];

  return (
    <section className="as-career-focus">

      {/* Section heading */}
      <div className="as-career-heading">
        <p className="as-professional-kicker">
          CAREER DIRECTION
        </p>

        <h3>Technical Specializations</h3>

        <p>
          Explore the technical domains I am focused
          on developing throughout my career.
        </p>
      </div>

      {/* Interactive specialization selector */}
      <div className="as-career-layout">

        <div
          className="as-career-selector"
          role="group"
          aria-label="Technical specializations"
        >
          {careerFocus.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={activeId === item.id}
              onClick={() => setActiveId(item.id)}
              className={`as-career-option ${
                activeId === item.id
                  ? 'as-career-option-active'
                  : ''
              }`}
            >
              <span className="as-career-icon">
                {focusIcons[item.id] ?? 'IT'}
              </span>

              <span className="as-career-option-title">
                {item.title}
              </span>

              <span
                className="as-career-arrow"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          ))}
        </div>

        {/* Selected specialization details */}
        <div
          className="as-career-display"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFocus.id}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -8,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
              }}
            >
              <span className="as-career-display-icon">
                {focusIcons[activeFocus.id] ?? 'IT'}
              </span>

              <p className="as-professional-kicker">
                SPECIALIZATION AREA
              </p>

              <h4>{activeFocus.title}</h4>

              <p className="as-career-description">
                {activeFocus.description}
              </p>

              <div className="as-career-divider" />

              <p className="as-career-skills-label">
                RELATED TECHNOLOGIES
              </p>

              <div className="as-career-skills">
                {activeFocus.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Preferred job roles */}
      <div className="as-career-roles">
        <p className="as-professional-kicker">
          CAREER OPPORTUNITIES
        </p>

        <h3>Preferred Job Roles</h3>

        <p>
          Entry-level opportunities aligned with my
          networking and infrastructure interests.
        </p>

        <div className="as-career-role-grid">
          {professionalProfile.preferredRoles.map(
            (role, index) => (
              <div
                key={role}
                className="as-career-role"
              >
                <span className="as-career-role-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{role}</span>
              </div>
            )
          )}
        </div>
      </div>

    </section>
  );
}