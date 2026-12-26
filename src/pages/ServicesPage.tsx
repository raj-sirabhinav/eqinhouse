import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Check, 
  X, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Shield, 
  ShieldAlert
} from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

export const ServicesPage: React.FC = () => {
  const [comparisonMode, setComparisonMode] = useState<'manual' | 'deterministic'>('deterministic');

  const comparisonRows = [
    {
      metric: 'Inbound Ingestion Latency',
      manual: '42.4 Minutes (Polling + SDR queue)',
      deterministic: '< 60 Seconds Target SLA (<500ms HTTP POST webhook)',
      detail: 'Decoupled from CRM polling with stateless round-robin + Google/Outlook Free-Busy APIs.',
    },
    {
      metric: 'Enrichment Data Coverage',
      manual: '~55–65% (Single-vendor lookup & manual SDR research)',
      deterministic: '95%+ (Multi-vendor Clay waterfall & root-domain deduplication)',
      detail: 'Pre-CRM root-domain deduplication + cost-first waterfall (Apollo -> Prospeo -> Clearbit).',
    },
    {
      metric: 'CRM Schema Governance',
      manual: 'Unstructured text fields, duplicate accounts, messy data',
      deterministic: 'System-only write locks, strict ISO picklists, audit logs',
      detail: 'Monotonic lifecycle states enforced by validation rules and full change audit logs.',
    },
    {
      metric: 'Sales Rep Alerting Channel',
      manual: 'Generic email notification or CRM task backlog',
      deterministic: 'Interactive Slack Block Kit deal dossier (1-click claim)',
      detail: '<60s total target SLA with enriched dossier, calendar booking link, and 5-min dead-letter escalation.',
    },
    {
      metric: 'Human Triage Overhead',
      manual: '15–20 hours/week spent on manual copy-pasting',
      deterministic: '0 hours (Fully automated deterministic execution)',
      detail: 'SDRs focus on qualified buyer engagement rather than cross-referencing LinkedIn.',
    },
    {
      metric: 'Pure Economic Recovery',
      manual: '-$454,800 / year (30% latency decay + 1.5 FTE SDR drag + API waste)',
      deterministic: '+$454,800 / year ($360k ARR recovery + $94.8k op savings baseline)',
      detail: 'Standard Enterprise Baseline ($25,000 ACV, 40 inbound demos/mo, 10% win rate). Calibrated in Stage 1.',
    },
  ];

  // Interactive Stage Card State: active selection + hover focus
  const [selectedStage, setSelectedStage] = useState<'stage-1' | 'stage-2' | 'stage-3'>('stage-2');
  const [hoveredStage, setHoveredStage] = useState<'stage-1' | 'stage-2' | 'stage-3' | null>(null);

  // The effectively focused stage is the hovered card, or falling back to the selected card
  const effectiveStage = hoveredStage ?? selectedStage;

  const stages = [
    {
      id: 'stage-1' as const,
      label: 'Stage 1 • 7-Day Sprint',
      title: 'Forensic Pipeline & Latency Audit',
      desc: 'Forensic technical audit of your inbound funnel, CRM schema hygiene, and speed-to-lead routing latency.',
      price: '$3,500',
      period: 'Fixed Fee',
      timeline: '7-day sprint • 20-minute discovery call',
      icon: Clock,
      deliverables: [
        'Complete CRM schema & field bloat teardown (HubSpot or Salesforce).',
        'Webhook dispatch & routing latency trace calibrated to live telemetry.',
        'Synthetic inbound test (audit@eqinhouse.com / [EQ-TEST] / Apex Global Systems).',
        'Prioritized 90-day remediation backlog calibrating your baseline economics.',
      ],
      antiScope: 'NO production code deployment • NO ad-hoc tool setup • NO cold outreach copywriting.',
      slaBadge: '7-Day Fixed Sprint • Live Telemetry Baseline Calibration',
      ctaText: 'Book Stage 1 Audit',
      ctaHref: '/intake?tier=diagnostic',
    },
    {
      id: 'stage-2' as const,
      label: '★ MOST SELECTED • Stage 2 • 30-Day Sprint',
      title: 'Deterministic Pipeline Deployment',
      desc: 'Turnkey engineering deployment. We install the 4 Locked Production Engines directly into your revenue stack.',
      price: '$12,500',
      period: 'Fixed Fee',
      timeline: '30-day sprint • 4 Locked Production Engines',
      icon: Layers,
      deliverables: [
        'Instant Inbound Dispatch Pipeline: <500ms HTTP POST webhooks + stateless round-robin + Google/Outlook Free-Busy APIs.',
        'Automated Buyer Intelligence Engine: Pre-CRM root-domain deduplication + cost-first Apollo → Prospeo → Clearbit waterfall.',
        'Deterministic Schema & Data Governance: System-only write locks, strict ISO picklists, monotonic lifecycle states, audit logs.',
        'Interactive 1-Click Rep Alerting: Slack Block Kit deal dossiers in <60s total target SLA + 5-min dead-letter escalation.',
      ],
      antiScope: 'NO front-end CMS web builds • NO manual SDR list generation • NO custom internal software coding.',
      slaBadge: '30-Day Fixed-Scope Delivery • Zero Billable Hour Overages',
      ctaText: 'Deploy Production Engines',
      ctaHref: '/intake?tier=core-engine',
    },
    {
      id: 'stage-3' as const,
      label: 'Stage 3 • Monthly Retainer',
      title: 'Active Pipeline Safeguard Retainer',
      desc: 'Dedicated systems governance and schema protection for scaleups shipping new product lines, territories, and multi-channel motions.',
      price: '$6,500',
      period: '/ Month',
      timeline: 'Monthly recurring • Async Target SLA',
      icon: Shield,
      deliverables: [
        '1 major architectural update per month (e.g., expansion routing, scoring model).',
        'Weekly async triage & schema change management via GitHub/Linear.',
        'Webhook & API endpoint maintenance with dead-letter escalation monitoring.',
        'Bi-weekly 45-min strategic sync with CRO or VP Revenue Operations.',
      ],
      antiScope: 'NO operational triage backlog • NO real-time emergency ticketing • Max 1 strategic architecture update per sprint.',
      slaBadge: 'Monthly Recurring • Continuous Systems Safeguard',
      ctaText: 'Retain Systems Architecture',
      ctaHref: '/intake?tier=fractional',
    },
  ];

  return (
    <div className="relative z-10 space-y-20 py-8 sm:py-14">
      
      {/* =========================================================================
          SECTION 1: HEADER
         ========================================================================= */}
      <section className="text-center max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#f3ede4] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] mb-6 font-sans"
        >
          <Shield className="h-3.5 w-3.5 text-[#6366F1]" />
          <span>Fixed-Fee Engineering &bull; Strict Deliverables &bull; Zero Scope Creep</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-serif text-[var(--text-primary)] tracking-tight leading-tight font-normal"
        >
          Deterministic Revenue Infrastructure.{' '}
          <span className="italic text-[#6366F1]">Zero Billable Hour Traps.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto font-sans"
        >
          No open-ended consulting or junior retainer bloat. Three structured engineering stages designed to eliminate pipeline leakage.
        </motion.p>
      </section>

      {/* =========================================================================
          SECTION 2: INTERACTIVE MODE TOGGLE & COMPARISON TABLE
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <TiltCard 
          maxTiltDeg={1.5} 
          hoverEffect={true} 
          className="bg-white border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 shadow-subtle"
        >
          {/* Header & Toggle Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
            <div>
              <h3 className="font-serif text-2xl text-[var(--text-primary)] font-normal">
                Operating Model Comparison
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5 font-sans">
                Toggle models to compare operational latency, enrichment rates, and data governance:
              </p>
            </div>

            {/* Segmented Toggle Switch */}
            <div className="inline-flex p-1 rounded-lg bg-[#f5ede4] border border-[#e6ded5] font-sans">
              <button
                onClick={() => setComparisonMode('manual')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  comparisonMode === 'manual'
                    ? 'bg-rose-100 text-rose-900 shadow-xs border border-rose-200'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Manual SDR Triage (42m lag)
              </button>
              <button
                onClick={() => setComparisonMode('deterministic')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  comparisonMode === 'deterministic'
                    ? 'bg-[#6366F1] text-white shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Automated Inbound (&lt;60s)
              </button>
            </div>
          </div>

          {/* Clean Table Container */}
          <div className="mt-4 overflow-x-auto font-sans">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                  <th className="py-3.5 px-4">Capability Vector</th>
                  <th className={`py-3.5 px-4 transition-colors ${comparisonMode === 'manual' ? 'text-rose-800 bg-rose-50/50 font-bold' : ''}`}>
                    Manual SDR Triage
                  </th>
                  <th className={`py-3.5 px-4 transition-colors ${comparisonMode === 'deterministic' ? 'text-[#6366F1] bg-indigo-50/30 font-bold' : ''}`}>
                    eqinhouse Deterministic Pipeline
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2ece3] text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr 
                    key={idx} 
                    className="hover:bg-[#faf7f3]/60 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-[var(--text-primary)]">
                      <div>{row.metric}</div>
                      <div className="text-xs text-[var(--text-secondary)] mt-0.5 font-normal">{row.detail}</div>
                    </td>
                    <td className={`py-4 px-4 transition-colors ${
                      comparisonMode === 'manual' 
                        ? 'bg-rose-50/40 font-medium text-rose-800 border-l border-r border-rose-100' 
                        : 'text-[var(--text-secondary)]'
                    }`}>
                      <div className="flex items-center space-x-2">
                        {comparisonMode === 'manual' && (
                          <X className="h-4 w-4 text-rose-600 shrink-0" />
                        )}
                        <span>{row.manual}</span>
                      </div>
                    </td>
                    <td className={`py-4 px-4 transition-colors ${
                      comparisonMode === 'deterministic' 
                        ? 'bg-indigo-50/20 font-semibold text-[var(--text-primary)] border-l border-r border-indigo-100' 
                        : 'text-[var(--text-secondary)]'
                    }`}>
                      <div className="flex items-center space-x-2">
                        {comparisonMode === 'deterministic' && (
                          <Check className="h-4 w-4 text-[#6366F1] shrink-0" />
                        )}
                        <span>{row.deterministic}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Footnote / Caption */}
          <p className="mt-4 text-xs text-[var(--text-secondary)] leading-relaxed font-sans border-t border-[var(--border-subtle)] pt-4">
            Standard Enterprise Baseline (calibrated to live client telemetry during Stage 1) modeled on $25,000 ACV, 40 inbound demos/month, 30% latency decay, and 10% win rate: +$360,000/yr ARR pipeline recovery baseline plus $94,800/yr operational savings ($75,000 reclaimed SDR research time + $19,800 Clay enrichment optimization &mdash; 55% of $36,000/yr spend). Against $81,000 Year-1 studio investment ($3,500 Stage 1 + $12,500 Stage 2 + 10 &times; $6,500 Stage 3), projected net operational surplus is +$13,800/yr before any conversion lift (~5.6x gross baseline impact).
          </p>

          {/* Banner */}
          <div className="mt-4 p-4 rounded-xl bg-[#FAF8F5] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
            <span className="text-[var(--text-secondary)]">
              {comparisonMode === 'manual'
                ? 'MIT/HBR research: Qualification drops 4x (75%) past 10 minutes vs. 5 minutes, and leads are 21x less likely to qualify at 30 minutes.'
                : 'Sub-60s target SLA responses convert nearly 5x better (Velocify) with +$454,800/yr Standard Enterprise Baseline gross impact.'}
            </span>
            <Link
              to="/intake"
              className="text-[#6366F1] hover:underline font-semibold inline-flex items-center gap-1 shrink-0"
            >
              Protect Inbound Conversion →
            </Link>
          </div>
        </TiltCard>
      </section>

      {/* =========================================================================
          SECTION 3: THREE-STAGE ENGINEERING ROADMAP (INTERACTIVE SELECTION)
         ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif text-[var(--text-primary)] tracking-tight font-normal">
            Three-Stage Engineering Roadmap. Bound By Contract.
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)] max-w-xl mx-auto font-sans">
            Clear deliverables, locked execution timelines, and strict anti-scope definitions for consistent engineering outcomes.
          </p>
        </div>

        {/* Card Grid with container onMouseLeave to reset to selectedStage */}
        <div 
          onMouseLeave={() => setHoveredStage(null)}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {stages.map((stage) => {
            const isFocused = effectiveStage === stage.id;
            const isSelected = selectedStage === stage.id;
            const Icon = stage.icon;

            return (
              <TiltCard
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                onMouseEnter={() => setHoveredStage(stage.id)}
                hoverEffect={true}
                maxTiltDeg={2.5}
                style={{
                  boxShadow: isFocused ? '0 12px 30px -5px rgba(99, 102, 241, 0.20)' : undefined,
                }}
                className={`p-7 flex flex-col justify-between relative cursor-pointer ${
                  isFocused
                    ? 'border-2 border-[#6366F1] bg-[#FAF8F5]'
                    : 'border border-[#E5DDD0] bg-white hover:border-[#d6cbbf]'
                }`}
              >
                {/* Floating Pill Badge pinned to top-center of the focused card */}
                {isFocused && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#6366F1] text-white text-[11px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1 shadow-xs pointer-events-none whitespace-nowrap z-20">
                    <Sparkles className="h-3 w-3" />
                    <span>
                      {stage.id === 'stage-2' && isSelected
                        ? '★ MOST SELECTED'
                        : isSelected
                        ? '★ ACTIVE SELECTION'
                        : stage.id === 'stage-2'
                        ? '★ MOST SELECTED'
                        : '★ ACTIVE SELECTION'}
                    </span>
                  </div>
                )}

                <div>
                  {/* Top Category Badge & Icon */}
                  <div className="flex items-center justify-between mb-4 mt-1">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium font-sans border transition-colors ${
                      isFocused 
                        ? 'bg-indigo-50 text-[#6366F1] border-indigo-200 font-semibold' 
                        : 'bg-[#f5ede4] text-[var(--text-primary)] border-[#e6ded5]'
                    }`}>
                      {stage.label}
                    </span>
                    <Icon className={`h-4 w-4 transition-colors ${isFocused ? 'text-[#6366F1]' : 'text-[var(--text-secondary)]'}`} />
                  </div>

                  <h3 className="text-2xl font-serif text-[var(--text-primary)] font-normal">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed font-sans min-h-[36px]">
                    {stage.desc}
                  </p>

                  {/* Pricing Box */}
                  <div className="mt-6 mb-6 p-4 rounded-xl bg-white border border-[var(--border-subtle)] transition-colors">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-serif text-[var(--text-primary)] font-normal">{stage.price}</span>
                      <span className="text-xs text-[var(--text-secondary)] font-medium uppercase font-sans">{stage.period}</span>
                    </div>
                    <div className="text-xs text-[var(--text-primary)] mt-1 font-medium flex items-center gap-1 font-sans">
                      <Check className="h-3.5 w-3.5 text-[#059669]" />
                      <span>{stage.timeline}</span>
                    </div>
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-3 mb-6 font-sans">
                    <div className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                      Included Deliverables:
                    </div>
                    <ul className="space-y-2.5 text-xs text-[var(--text-secondary)]">
                      {stage.deliverables.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#6366F1] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Anti Scope Box */}
                  <div className="p-3.5 rounded-xl bg-rose-500/[0.04] border border-dashed border-[#FCA5A5] text-xs mb-6 font-sans shadow-2xs">
                    <div className="font-semibold text-rose-900 mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                      <ShieldAlert className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                      <span>Strict Anti-Scope Protection:</span>
                    </div>
                    <p className="text-rose-950/80 leading-relaxed font-mono text-[11px]">
                      {stage.antiScope}
                    </p>
                  </div>
                </div>

                {/* Contractual SLA Target Pill & Dynamic CTA Button */}
                <div className="space-y-3 pt-2">
                  <div className="w-full py-1.5 px-2.5 rounded-md bg-[#FAF8F5] border border-[#E5DDD0] text-[11px] font-mono font-medium text-[var(--text-secondary)] text-center flex items-center justify-center gap-1.5 shadow-2xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669] shrink-0" />
                    <span className="truncate">{stage.slaBadge}</span>
                  </div>

                  <Link
                    to={stage.ctaHref}
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full inline-flex items-center justify-center py-3 px-4 rounded-lg text-sm font-medium font-sans transition-all shadow-xs ${
                      isFocused
                        ? 'text-white bg-[#6366F1] hover:bg-[#4f46e5] shadow-[0_4px_12px_rgba(99,102,241,0.25)]'
                        : 'text-[var(--text-primary)] bg-white hover:bg-[#f5ede4] border border-[#e6ded5]'
                    }`}
                  >
                    <span>{stage.ctaText}</span>
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Year-1 Economics & International Billing Rails Strip */}
        <div className="mt-10 rounded-2xl border border-[#E5DDD0] bg-[#FAF8F5] p-6 sm:p-8 shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-semibold text-[#6366F1] uppercase tracking-wider">
                YEAR-1_ECONOMICS // STANDARD ENTERPRISE BASELINE
              </div>
              <h3 className="font-serif text-xl text-[var(--text-primary)] font-normal">
                $81,000 Year-1 Investment vs. $94,800/yr Operational Savings
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                $3,500 Stage 1 + $12,500 Stage 2 + (10 &times; $6,500) Stage 3 = <strong className="text-[var(--text-primary)]">$81,000</strong>. Against $94,800/yr baseline operational savings ($75,000 reclaimed SDR research time + $19,800 Clay optimization &mdash; 55% of $36,000/yr spend), projected net operational surplus is <strong className="text-emerald-800">+$13,800/yr</strong> before any conversion lift. Adding the +$360,000/yr ARR recovery baseline yields <strong className="text-[var(--text-primary)]">~5.6x gross baseline impact</strong>.
              </p>
            </div>

            <div className="space-y-2.5 lg:border-l lg:border-[#E6DFD5] lg:pl-6">
              <div className="text-[11px] font-mono font-semibold text-[#0F172A] uppercase tracking-wider">
                APPROVED INTERNATIONAL BILLING (USD / EUR / GBP)
              </div>
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                Exclusively for Western-incorporated B2B SaaS entities (United States, Canada, United Kingdom, European Union, and Australia).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-white border border-[#E6DFD5]">
                  <div className="text-[10px] uppercase text-[var(--text-secondary)]">Primary Rail</div>
                  <div className="font-semibold text-[#0F172A] mt-0.5">Skydo US ACH/Fedwire</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#E6DFD5]">
                  <div className="text-[10px] uppercase text-[var(--text-secondary)]">Secondary Rail</div>
                  <div className="font-semibold text-[#0F172A] mt-0.5">Skydo International SWIFT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
