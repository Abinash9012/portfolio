import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillCategories, type Skill } from '../data/portfolio';
import { skillDetails } from '../data/skillDetails';
import SkillExplorer from './SkillExplorer';
import { EASE, SectionHeading } from './fx';


const HUES = [
  '#0878F9',
  '#00D9FF',
  '#9B6DFF',
  '#38BDF8',
  '#60A5FA',
  '#22D3EE',
  '#818CF8',
];

export default function Skills() {
  const [cat, setCat] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const category = skillCategories[cat];
  const hue = HUES[cat % HUES.length];
  const query = search.trim().toLowerCase();

const allSkills = skillCategories.flatMap(
  (item) => item.skills
);

const visibleSkills = query
  ? allSkills.filter((skill) => {
      const detail = skillDetails[skill.name];

      const searchableText = [
        skill.name,
        skill.mono,
        skill.note,
        detail?.description,
        detail?.context,
        ...(detail?.applications ?? []),
        ...(detail?.commands ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    })
  : category.skills;

const totalSkills = allSkills.length;
  return (
    <>
      <SectionHeading kicker="TECHNICAL EXPERTISE" title="Skills & Technologies" aside={<p className="max-w-xs text-sm text-mist">Explore technical skills, practical applications, relevant commands and project evidence.</p>} />

      <div className="gutter grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        {/* genre list */}
        <div className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0" role="tablist" aria-label="Skill categories">
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === cat}
              onClick={() => {
                setCat(i);
                setSelectedSkill(null);
                setSearch('');
  }}
              className={`group relative shrink-0 rounded-lg px-4 py-3 text-left transition lg:px-5 ${i === cat ? 'text-bone' : 'text-smoke hover:text-bone'}`}
            >
              {i === cat && (
  <motion.span
    layoutId="skill-tab"
    className="absolute inset-0 rounded-lg bg-[#0878F9]/10 ring-1 ring-[#00D9FF]/25"
    transition={{ duration: 0.45, ease: EASE }}
  />
)}
              {i === cat && <motion.span layoutId="skill-bar" className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded lg:block" style={{ background: hue }} />}
              <span className="relative block font-display text-2xl tracking-wide lg:text-3xl">{c.title}</span>
              <span className="relative hidden text-xs text-smoke lg:block">
                {c.skills.length} skills · {c.subtitle}
              </span>
            </button>
          ))}
        </div>

        {/* skill cards */}
        <div className="min-h-[340px]">
          {/* Technical skill search */}
<div className="as-skill-search-panel">
  <div className="as-skill-search">

    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>

    <input
      type="search"
      value={search}
      placeholder="Search skills, protocols, commands..."
      aria-label="Search technical skills"
      onChange={(event) => {
        setSearch(event.target.value);
        setSelectedSkill(null);
      }}
    />

    {search && (
      <button
        type="button"
        className="as-search-clear"
        aria-label="Clear skill search"
        onClick={() => {
          setSearch('');
          setSelectedSkill(null);
        }}
      >
        ✕
      </button>
    )}
  </div>

  <div className="as-skill-search-info">
    <span role="status">
      {query
        ? `${visibleSkills.length} matching skills`
        : `${category.skills.length} skills in ${category.title}`}
    </span>

    <span>
      {totalSkills} total skills
    </span>
  </div>
</div>
          <AnimatePresence mode="wait">
            <motion.div key={query ? 'search-results' : category.id} initial="hidden" animate="show" exit="exit" transition={{ staggerChildren: 0.05 }}>
              <motion.p
                className="mb-5 text-sm text-mist"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }}
              >
                {query ? (
  <>
    <span className="font-semibold text-bone">
      Search Results
    </span>
    {' — '}Across all skill categories
  </>
) : (
  <>
    <span className="font-semibold text-bone">
      {category.title}
    </span>
    {' — '}{category.subtitle}
  </>
)}
              </motion.p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {visibleSkills.map((s) => (
                  <SkillCard
  key={s.name}
  skill={s}
  hue={hue}
  active={selectedSkill === s.name}
  onSelect={() =>
    setSelectedSkill((current) =>
      current === s.name ? null : s.name
    )
  }
/>
                ))}
              </div>
              {/* Empty search results */}
{visibleSkills.length === 0 && (
  <div className="as-skill-empty">

    <span
      className="as-skill-empty-icon"
      aria-hidden="true"
    >
      ?
    </span>

    <h3 className="text-lg font-semibold text-bone">
      No matching skills
    </h3>

    <p className="mt-2 text-sm text-mist">
      Try searching for a protocol, technology
      or networking command.
    </p>

    <button
      type="button"
      className="as-skill-reset"
      onClick={() => {
        setSearch('');
        setSelectedSkill(null);
      }}
    >
      Clear Search
    </button>

  </div>
)}
              <AnimatePresence mode="wait">
  {selectedSkill && (
    <SkillExplorer
      key={selectedSkill}
      skillName={selectedSkill}
      onClose={() => setSelectedSkill(null)}
    />
  )}
</AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function SkillCard({
  skill,
  hue,
  active,
  onSelect,
}: {
  skill: Skill;
  hue: string;
  active: boolean;
  onSelect: () => void;
}) {
  const detail = skillDetails[skill.name];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      variants={{
        hidden: {
          opacity: 0,
          y: 20,
          scale: 0.96,
        },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.45,
            ease: EASE,
          },
        },
        exit: {
          opacity: 0,
          y: -10,
          transition: { duration: 0.2 },
        },
      }}
      className={`as-skill-card ${
        active ? 'as-skill-card-active' : ''
      }`}
    >
      {/* Ambient glow */}
      <span
        aria-hidden="true"
        className="as-skill-glow"
        style={{ background: hue }}
      />

      {/* Technical monogram */}
      <span
        className="as-skill-monogram"
        style={{
          color: hue,
          background: `${hue}18`,
          borderColor: `${hue}40`,
        }}
        aria-hidden="true"
      >
        {skill.mono}
      </span>

      {/* Selection indicator */}
      <span
        aria-hidden="true"
        className={`as-skill-indicator ${
          active ? 'as-skill-indicator-active' : ''
        }`}
      />

      {/* Skill name */}
      <span className="relative mt-4 block text-sm font-semibold text-bone">
        {skill.name}
      </span>

      {/* Learning context */}
      {detail && (
        <span className="relative mt-2 block text-[11px] leading-relaxed text-mist">
          {detail.context}
        </span>
      )}

      {/* Optional existing note */}
      {skill.note && (
        <span className="relative mt-2 text-[10px] uppercase tracking-wider text-[#80CFFF]">
          {skill.note}
        </span>
      )}

      {/* Explore indicator */}
      <span className="as-skill-action">
        {active ? 'Selected' : 'Explore skill'}
        <span aria-hidden="true">
          {active ? '✓' : '→'}
        </span>
      </span>
    </motion.button>
  );
}
