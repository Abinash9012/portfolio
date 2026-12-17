import { motion, useReducedMotion } from 'framer-motion';
import { credentials } from '../data/credentials';

export default function CredentialTimeline() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="as-credential-timeline">

      {/* Timeline heading */}
      <div className="as-timeline-heading">
        <p className="as-timeline-kicker">
          PROFESSIONAL JOURNEY
        </p>

        <h3 className="font-display text-3xl text-bone">
          Education & Training Timeline
        </h3>

        <p className="mt-2 text-sm text-mist">
          Academic foundations, technical development
          and continuous learning.
        </p>
      </div>

      {/* Timeline entries */}
      <ol className="as-timeline-track">
        {credentials.map((credential, index) => (
          <motion.li
            key={credential.id}
            className="as-timeline-entry"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -20 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : index * 0.1,
            }}
          >
            <span
              className={`as-timeline-node ${
                credential.status === 'completed'
                  ? 'as-timeline-node-completed'
                  : 'as-timeline-node-progress'
              }`}
              aria-hidden="true"
            />

            <div className="as-timeline-content">

              <div className="as-timeline-meta">
                <span className="as-timeline-period">
                  {credential.period ?? 'Date not specified'}
                </span>

                <span
                  className={
                    credential.status === 'completed'
                      ? 'as-timeline-completed'
                      : 'as-timeline-progress'
                  }
                >
                  {credential.status === 'completed'
                    ? 'Completed'
                    : 'In Progress'}
                </span>
              </div>

              <h4 className="as-timeline-title">
                {credential.title}
              </h4>

              <p className="as-timeline-issuer">
                {credential.issuer}
              </p>

              <p className="as-timeline-description">
                {credential.description}
              </p>

            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}