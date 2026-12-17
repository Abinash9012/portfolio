import { motion, useReducedMotion } from 'framer-motion';
import { professionalProfile } from '../data/professionalProfile';
import { projects } from '../data/portfolio';
import { SectionHeading } from './fx';
import CareerFocus from './CareerFocus';

export default function ProfessionalProfile() {
  const reducedMotion = useReducedMotion();

  const highlights = [
    {
      icon: '01',
      label: 'Career Level',
      value: professionalProfile.careerStage,
    },
    {
      icon: '02',
      label: 'Education',
      value: 'B.Tech CSE',
    },
    {
      icon: '03',
      label: 'Technical Training',
      value: 'CCNA Training Completed',
    },
    {
      icon: '04',
      label: 'Portfolio Projects',
      value: String(projects.length),
    },
  ];

  return (
    <>
      <SectionHeading
        kicker="CAREER PROFILE"
        title="Professional Profile"
        aside={
          <p className="max-w-xs text-sm text-mist">
            Professional background, technical direction
            and career objectives.
          </p>
        }
      />

      <div className="gutter">
        <motion.article
          className="as-professional-profile"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
          }}
        >
          {/* Professional identity */}
          <header className="as-professional-header">
            <div className="as-professional-logo">
              <img
                src="/assets/as-logo.svg"
                alt="AS Logo"
              />
            </div>

            <div className="as-professional-identity">
              <p className="as-professional-kicker">
                NETWORKING & IT INFRASTRUCTURE
              </p>

              <h3>{professionalProfile.fullName}</h3>

              <p className="as-professional-headline">
                {professionalProfile.headline}
              </p>

              <div className="as-professional-availability">
                <span aria-hidden="true" />
                {professionalProfile.availability}
              </div>
            </div>
          </header>

          {/* Career highlights */}
          <div className="as-professional-highlights">
            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="as-professional-highlight"
              >
                <span className="as-highlight-number">
                  {highlight.icon}
                </span>

                <p>{highlight.label}</p>
                <h4>{highlight.value}</h4>
              </div>
            ))}
          </div>

          {/* Professional summary */}
          <section className="as-professional-summary">
            <p className="as-professional-kicker">
              ABOUT MY CAREER
            </p>

            <h4>Professional Summary</h4>

            <p>{professionalProfile.summary}</p>
          </section>

          {/* Academic and technical background */}
          <div className="as-professional-background">

            <section className="as-background-card">
              <span className="as-background-label">
                ACADEMIC FOUNDATION
              </span>

              <h4>
                {professionalProfile.education.degree}
              </h4>

              <p>
                {professionalProfile.education.institution}
              </p>

              <span className="as-background-period">
                {professionalProfile.education.period}
              </span>
            </section>

            <section className="as-background-card">
              <span className="as-background-label">
                TECHNICAL DEVELOPMENT
              </span>

              <h4>
                {professionalProfile.training.title}
              </h4>

              <p>
                {professionalProfile.training.institution}
              </p>

              <span className="as-background-completed">
                ✓ {professionalProfile.training.status}
              </span>
            </section>

          </div>
        </motion.article>

        <CareerFocus />

      </div>
    </>
  );
}