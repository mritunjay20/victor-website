import { useState, FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp, Check, Copy, Cpu } from 'lucide-react';
import { SectionId, StudioCopy } from '../types/studio';
import { MagneticButton } from './MagneticButton';
import { TiltGlassCard } from './TiltGlassCard';

interface ScrollSectionsProps {
  copy: StudioCopy;
  onNavigate: (section: SectionId) => void;
}

export function ScrollSections({ copy, onNavigate }: ScrollSectionsProps) {
  const prefersReduced = useReducedMotion();

  // Section 02 interactive module
  const [activeTechId, setActiveTechId] = useState(copy.technology.modules[0].id);
  const activeTech =
    copy.technology.modules.find((m) => m.id === activeTechId) ?? copy.technology.modules[0];

  // Section 03 interactive concept
  const [activeConceptId, setActiveConceptId] = useState(copy.innovation.concepts[0].id);
  const activeConcept =
    copy.innovation.concepts.find((c) => c.id === activeConceptId) ?? copy.innovation.concepts[0];

  // Section 04 active project preview + broken-image fallback map
  const [activeProjectId, setActiveProjectId] = useState(copy.works.items[0].id);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const activeProject =
    copy.works.items.find((p) => p.id === activeProjectId) ?? copy.works.items[0];

  // Section 05 contact form & copy-email state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<'TECHNOLOGY' | 'INNOVATION'>('TECHNOLOGY');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const revealProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
      };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('studio@nev.future');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete all required fields before transmitting.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please provide a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <div className="relative z-20 w-full divide-y divide-[#292A34]/55">
      {/* SECTION 01 — ABOUT */}
      <section
        id="section-about"
        className="relative px-6 md:px-10 lg:pl-[24.5%] lg:pr-[10%] py-16 md:py-24 border-t border-[#292A34]/55"
      >
        <motion.div {...revealProps} className="max-w-[760px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3.5 h-[9px] bg-[#1716FF]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#888A96]">
              {copy.about.index} · {copy.about.kicker}
            </span>
          </div>

          <h2 className="font-tech text-3xl sm:text-4xl lg:text-[42px] font-light tracking-[0.05em] uppercase text-[#F4F4F5] mb-5 text-balance">
            {copy.about.title}
          </h2>

          <p className="text-[13px] sm:text-[14px] leading-[1.78] text-[#B0B2BE] font-light max-w-[60ch] mb-9">
            {copy.about.lead}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#292A34]/80 py-6 mb-9 gap-6 sm:gap-0">
            {copy.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={idx !== 0 ? 'sm:pl-8 sm:border-l sm:border-[#292A34]/80' : 'sm:pr-6'}
              >
                <div className="font-tech text-2xl sm:text-3xl font-light text-[#F4F4F5] tabular-nums tracking-[0.06em]">
                  {pillar.value}
                </div>
                <div className="text-[9.5px] tracking-[0.18em] uppercase text-[#888A96] mt-1">
                  {pillar.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-4 mb-9">
            <span className="w-[1.5px] h-8 bg-[#F4F4F5] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] leading-[1.7] text-[#888A96] max-w-[56ch] font-light">
              {copy.about.manifesto}
            </p>
          </div>

          <MagneticButton
            onClick={() => onNavigate('technology')}
            className="inline-flex items-center gap-3 px-7 h-[42px] border border-[#2C2D3A] hover:border-[#F4F4F5]/75 hover:bg-white/[0.04] transition-colors text-[9.5px] font-medium tracking-[0.22em] uppercase text-[#F4F4F5]"
          >
            <span className="relative z-10">{copy.about.cta}</span>
            <ArrowRight className="relative z-10 w-3.5 h-3.5" strokeWidth={1.5} />
          </MagneticButton>
        </motion.div>
      </section>

      {/* SECTION 02 — TECHNOLOGY */}
      <section
        id="section-technology"
        className="relative px-6 md:px-10 lg:pl-[24.5%] lg:pr-[10%] py-16 md:py-24"
      >
        <motion.div {...revealProps} className="max-w-[820px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3.5 h-[9px] bg-[#1716FF]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#888A96]">
              {copy.technology.index} · {copy.technology.kicker}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <h2 className="font-tech text-3xl sm:text-4xl font-light tracking-[0.05em] uppercase text-[#F4F4F5]">
              {copy.technology.title}
            </h2>
            <p className="text-[11.5px] leading-[1.6] text-[#888A96] max-w-[36ch] font-light">
              {copy.technology.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#292A34]/80 bg-[#0D0E14]/70">
            {/* Interactive Module Selector */}
            <div className="lg:col-span-5 divide-y divide-[#292A34]/70 border-b lg:border-b-0 lg:border-r border-[#292A34]/80">
              {copy.technology.modules.map((mod) => {
                const active = mod.id === activeTech.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveTechId(mod.id)}
                    className={`w-full text-left p-5 transition-colors duration-150 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF] ${
                      active ? 'bg-white/[0.045]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#6E707D] mb-1.5">
                      <span className="tabular-nums">{mod.index}</span>
                      <span className={active ? 'text-[#F4F4F5]' : ''}>{mod.spec}</span>
                    </div>
                    <div className="font-tech text-lg tracking-[0.05em] text-[#F4F4F5]">
                      {mod.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Vector Topology Display */}
            <div className="lg:col-span-7 p-6 flex flex-col justify-between min-h-[260px]">
              <div className="relative h-[130px] border border-[#292A34]/60 bg-[#08090D]/80 overflow-hidden mb-5">
                <svg
                  viewBox="0 0 100 80"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  {/* Precision grid lines */}
                  <line x1="25" y1="0" x2="25" y2="80" stroke="#292A34" strokeWidth="0.3" />
                  <line x1="50" y1="0" x2="50" y2="80" stroke="#292A34" strokeWidth="0.3" />
                  <line x1="75" y1="0" x2="75" y2="80" stroke="#292A34" strokeWidth="0.3" />
                  <line x1="0" y1="40" x2="100" y2="40" stroke="#292A34" strokeWidth="0.3" />

                  {/* Animated connecting polyline */}
                  <motion.polyline
                    key={activeTech.id}
                    fill="none"
                    stroke="#1716FF"
                    strokeWidth="0.7"
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    points={activeTech.nodes.map(([nx, ny]) => `${nx},${ny}`).join(' ')}
                  />

                  {activeTech.nodes.map(([nx, ny], idx) => (
                    <motion.g key={`${activeTech.id}-${idx}`}>
                      <circle cx={nx} cy={ny} r="1.4" fill="#F4F4F5" />
                      <circle
                        cx={nx}
                        cy={ny}
                        r="3.2"
                        fill="none"
                        stroke="rgba(244,244,245,0.22)"
                        strokeWidth="0.35"
                      />
                    </motion.g>
                  ))}
                </svg>
                <span className="absolute top-2.5 left-3 font-mono text-[8px] tracking-[0.2em] text-[#6E707D] uppercase">
                  TOPOLOGY · {activeTech.index}
                </span>
              </div>

              <div>
                <h3 className="font-tech text-xl tracking-[0.04em] text-[#F4F4F5] mb-2">
                  {activeTech.title}
                </h3>
                <p className="text-[12px] leading-[1.68] text-[#9A9CA8] font-light">
                  {activeTech.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 03 — INNOVATION */}
      <section
        id="section-innovation"
        className="relative px-6 md:px-10 lg:pl-[24.5%] lg:pr-[10%] py-16 md:py-24"
      >
        <motion.div {...revealProps} className="max-w-[820px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3.5 h-[9px] bg-[#1716FF]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#888A96]">
              {copy.innovation.index} · {copy.innovation.kicker}
            </span>
          </div>

          <h2 className="font-tech text-3xl sm:text-4xl font-light tracking-[0.05em] uppercase text-[#F4F4F5] mb-8">
            {copy.innovation.title}
          </h2>

          {/* Interactive Concept Tabs */}
          <div className="flex flex-wrap gap-2 mb-7">
            {copy.innovation.concepts.map((concept) => {
              const active = concept.id === activeConcept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => setActiveConceptId(concept.id)}
                  className={`px-4 py-2.5 border text-[9.5px] font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-1 focus-visible:outline-[#1716FF] ${
                    active
                      ? 'border-[#1716FF] bg-[#1716FF]/15 text-[#F4F4F5]'
                      : 'border-[#292A34] bg-[#0B0C11] text-[#888A96] hover:text-[#F4F4F5]'
                  }`}
                >
                  {concept.index} · {concept.title}
                </button>
              );
            })}
          </div>

          <TiltGlassCard
            tiltMax={2.5}
            className="border border-[#292A34]/80 bg-[#12131B]/65 backdrop-blur-md p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7">
                <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#888A96] mb-2">
                  {activeConcept.subtitle}
                </div>
                <h3 className="font-tech text-2xl sm:text-3xl font-light text-[#F4F4F5] mb-3">
                  {activeConcept.title}
                </h3>
                <p className="text-[12.5px] leading-[1.72] text-[#A0A2AE] font-light">
                  {activeConcept.description}
                </p>
              </div>

              <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#292A34]/75 pt-5 md:pt-0 md:pl-6 space-y-3">
                {activeConcept.principles.map((p, idx) => (
                  <div key={p} className="flex items-start gap-3">
                    <span className="font-mono text-[9px] text-[#1716FF] mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-[11.5px] text-[#D4D5DE] font-light leading-[1.5]">
                      {p}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TiltGlassCard>
        </motion.div>
      </section>

      {/* SECTION 04 — PROJECTS */}
      <section
        id="section-works"
        className="relative px-6 md:px-10 lg:pl-[24.5%] lg:pr-[10%] py-16 md:py-24"
      >
        <motion.div {...revealProps} className="max-w-[840px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3.5 h-[9px] bg-[#1716FF]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#888A96]">
              {copy.works.index} · {copy.works.kicker}
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 className="font-tech text-3xl sm:text-4xl font-light tracking-[0.05em] uppercase text-[#F4F4F5]">
              {copy.works.title}
            </h2>

            <div className="flex items-center gap-2">
              {copy.works.items.map((item) => {
                const active = item.id === activeProject.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveProjectId(item.id)}
                    className={`px-3 py-1.5 border font-mono text-[9.5px] tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'border-[#F4F4F5]/75 bg-white/[0.06] text-[#F4F4F5]'
                        : 'border-[#292A34] text-[#7F818E] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large 16:9 High-Resolution Visual Preview + Specification Panel */}
          <TiltGlassCard
            tiltMax={2}
            className="border border-[#292A34]/80 bg-[#0D0E14]/80 overflow-hidden"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08090D]">
              {!brokenImages[activeProject.id] ? (
                <motion.img
                  key={activeProject.id}
                  src={activeProject.image}
                  alt={activeProject.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [activeProject.id]: true }))
                  }
                  initial={prefersReduced ? false : { opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#171820] to-[#08090D] p-6">
                  <Cpu className="w-8 h-8 text-[#888A96] mb-2" strokeWidth={1.3} />
                  <span className="font-tech text-lg text-[#F4F4F5]">{activeProject.title}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0E14] via-[#0D0E14]/55 to-transparent"
              />
            </div>

            <div className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-7">
                <div className="flex items-center gap-2 font-mono text-[9.5px] text-[#888A96] mb-2">
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeProject.year}</span>
                </div>
                <h3 className="font-tech text-2xl sm:text-3xl font-light text-[#F4F4F5] mb-2.5">
                  {activeProject.title}
                </h3>
                <p className="text-[12px] leading-[1.68] text-[#9A9CA8] font-light">
                  {activeProject.summary}
                </p>
              </div>

              <div className="md:col-span-5 md:border-l md:border-[#292A34]/75 md:pl-6 space-y-3">
                <div>
                  <span className="block font-mono text-[8.5px] tracking-[0.2em] uppercase text-[#6E707D] mb-1">
                    OUTCOME
                  </span>
                  <span className="text-[12px] text-[#F4F4F5] tabular-nums">
                    {activeProject.outcome}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[8.5px] tracking-[0.2em] uppercase text-[#6E707D] mb-1">
                    ARCHITECTURE
                  </span>
                  <span className="font-mono text-[10.5px] text-[#888A96]">
                    {activeProject.architecture}
                  </span>
                </div>
              </div>
            </div>
          </TiltGlassCard>
        </motion.div>
      </section>

      {/* SECTION 05 — CONTACT & QUIET FOOTER */}
      <section
        id="section-contacts"
        className="relative px-6 md:px-10 lg:pl-[24.5%] lg:pr-[10%] py-16 md:py-24"
      >
        <motion.div {...revealProps} className="max-w-[680px]">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3.5 h-[9px] bg-[#1716FF]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#888A96]">
              {copy.contacts.index} · {copy.contacts.kicker}
            </span>
          </div>

          <h2 className="font-tech text-3xl sm:text-4xl font-light tracking-[0.05em] uppercase text-[#F4F4F5] mb-2">
            {copy.contacts.title}
          </h2>
          <p className="text-[12px] text-[#888A96] font-light mb-7 max-w-[54ch]">
            {copy.contacts.subtitle}
          </p>

          {submitted ? (
            <div className="border border-[#292A34] bg-[#111218]/80 p-7 mb-10">
              <div className="w-8 h-8 border border-[#1716FF] bg-[#1716FF]/15 flex items-center justify-center mb-4">
                <Check className="w-4 h-4 text-[#F4F4F5]" strokeWidth={1.75} />
              </div>
              <h3 className="font-tech text-xl uppercase tracking-[0.08em] text-[#F4F4F5] mb-2">
                {copy.contacts.successTitle}
              </h3>
              <p className="text-[12px] text-[#888A96] leading-[1.65] mb-6">
                {copy.contacts.successBody}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 h-[40px] border border-[#2C2D3A] hover:border-[#F4F4F5]/70 text-[9.5px] font-medium tracking-[0.2em] uppercase text-[#F4F4F5] transition-colors cursor-pointer"
              >
                {copy.contacts.resetLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 mb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[9px] font-mono tracking-[0.2em] uppercase text-[#888A96] mb-1.5"
                  >
                    {copy.contacts.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Vance"
                    className="w-full h-[42px] px-3.5 bg-[#0D0E14] border border-[#292A34] focus:border-[#1716FF] focus:outline-none text-[12px] text-[#F4F4F5] placeholder:text-[#454754] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[9px] font-mono tracking-[0.2em] uppercase text-[#888A96] mb-1.5"
                  >
                    {copy.contacts.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@company.io"
                    className="w-full h-[42px] px-3.5 bg-[#0D0E14] border border-[#292A34] focus:border-[#1716FF] focus:outline-none text-[12px] text-[#F4F4F5] placeholder:text-[#454754] transition-colors"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-[#888A96] mb-1.5">
                  {copy.contacts.scopeLabel}
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(['TECHNOLOGY', 'INNOVATION'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setScope(option)}
                      className={`h-[40px] border text-[9.5px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                        scope === option
                          ? 'border-[#1716FF] bg-[#1716FF]/15 text-[#F4F4F5]'
                          : 'border-[#292A34] bg-[#0D0E14] text-[#888A96] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[9px] font-mono tracking-[0.2em] uppercase text-[#888A96] mb-1.5"
                >
                  {copy.contacts.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Outline timeline, technical objectives, or design scope..."
                  className="w-full p-3.5 bg-[#0D0E14] border border-[#292A34] focus:border-[#1716FF] focus:outline-none text-[12px] text-[#F4F4F5] placeholder:text-[#454754] resize-none transition-colors"
                />
              </div>

              {error && (
                <p role="alert" className="text-[11px] text-[#F87171]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  className="px-7 h-[42px] border border-[#2C2D3A] bg-[#171820]/80 hover:border-[#F4F4F5]/75 hover:bg-white/[0.06] transition-colors text-[9.5px] font-medium tracking-[0.22em] uppercase text-[#F4F4F5]"
                >
                  <span className="relative z-10">{copy.contacts.submitLabel}</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#888A96] hover:text-[#F4F4F5] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3 h-3 text-[#1716FF]" strokeWidth={2} />
                  ) : (
                    <Copy className="w-3 h-3" strokeWidth={1.5} />
                  )}
                  <span>
                    studio@nev.future · {copiedEmail ? copy.contacts.copiedLabel : copy.contacts.copyLabel}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Quiet Footer Bar */}
          <footer className="pt-8 border-t border-[#292A34]/65 flex flex-wrap items-center justify-between gap-4 text-[9.5px] font-mono tracking-[0.16em] text-[#5C5E6B]">
            <span>N:EV DIGITAL STUDIO · ZURICH · TOKYO</span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-[#888A96] hover:text-[#F4F4F5] transition-colors cursor-pointer uppercase"
            >
              <span>{copy.contacts.backToTop}</span>
              <ArrowUp className="w-3 h-3" strokeWidth={1.5} />
            </button>
          </footer>
        </motion.div>
      </section>
    </div>
  );
}
