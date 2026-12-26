import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Lock, FileText } from 'lucide-react';

export type LegalDocType = 'confidentiality' | 'security' | 'privacy' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

const DOC_META: Record<Exclude<LegalDocType, null>, { badge: string; title: string; subtitle: string; icon: React.FC<{ className?: string }> }> = {
  confidentiality: {
    badge: 'LEGAL_FRAMEWORK // MUTUAL NDA',
    title: 'Confidentiality Agreement',
    subtitle: 'Standard mutual non-disclosure and commercial terms for Equilibrium Inhouse engagements.',
    icon: FileText,
  },
  security: {
    badge: 'SECURITY_POSTURE // CONTROL ALIGNMENT',
    title: 'Security & SOC-2 Posture',
    subtitle: 'Operational security controls aligned with SOC 2 Trust Services Criteria.',
    icon: Shield,
  },
  privacy: {
    badge: 'DATA_GOVERNANCE // PRIVACY NOTICE',
    title: 'Privacy Policy',
    subtitle: 'How eqinhouse.com handles executive intake and website telemetry data.',
    icon: Lock,
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ activeDoc, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeDoc) {
        onClose();
      }
    };

    if (activeDoc) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeDoc, onClose]);

  const meta = activeDoc ? DOC_META[activeDoc] : null;
  const Icon = meta?.icon;

  return (
    <AnimatePresence>
      {activeDoc && meta && Icon && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0F172A]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-[#E5DDD0] bg-[#FAF8F5] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-[#E6DFD5] bg-white flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-[10px] font-mono font-semibold text-[#6366F1] uppercase tracking-wider">
                  <Icon className="h-3 w-3" />
                  <span>{meta.badge}</span>
                </div>
                <h2 id="legal-modal-title" className="font-serif text-2xl sm:text-3xl text-[#000000] font-normal leading-tight">
                  {meta.title}
                </h2>
                <p className="text-xs text-[var(--text-secondary)] font-sans">
                  {meta.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close document"
                className="h-9 w-9 shrink-0 rounded-xl border border-[#E5DDD0] bg-[#FAF8F5] hover:bg-[#f0eae1] text-[#3F3D56] hover:text-[#000000] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-5 text-sm text-[var(--text-secondary)] leading-relaxed font-sans">
              {activeDoc === 'confidentiality' && (
                <>
                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      1. Scope of Confidential Information
                    </h3>
                    <p>
                      Equilibrium Inhouse (&ldquo;Studio&rdquo;, Patna, IN &bull; Remote) treats all client CRM schemas, API credentials, webhook endpoints, workflow topologies, enrichment vendor configurations, commercial metrics, and inbound lead logs as strictly confidential. Mutual confidentiality obligations apply automatically from the start of the Stage 1 Forensic Pipeline &amp; Latency Audit and remain in effect for three (3) years following engagement completion.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      2. Synthetic Test Identifiers &amp; Credential Hygiene
                    </h3>
                    <p>
                      All staging validations, webhook smoke tests, and secret-shopper inbound traces use standardized synthetic identifiers (<span className="font-mono text-xs text-[#0F172A]">audit@eqinhouse.com</span>, <span className="font-mono text-xs text-[#0F172A]">[EQ-TEST]</span>, <span className="font-mono text-xs text-[#0F172A]">Apex Global Systems</span>) so production reporting remains isolated and unpolluted. Temporary tokens and admin seats are revoked upon sprint sign-off.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      3. Commercial Scope &amp; International Billing
                    </h3>
                    <p>
                      Engagements are offered to Western-incorporated B2B SaaS entities (United States, Canada, United Kingdom, European Union, and Australia) under fixed-scope Statements of Work across the Three-Stage Engineering Roadmap. Standard invoicing is issued in USD, EUR, or GBP through approved Skydo settlement rails:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-[#0F172A]">
                      <li>Primary Rail: Skydo US ACH/Fedwire</li>
                      <li>Secondary Rail: Skydo International SWIFT</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      4. Legal Notices
                    </h3>
                    <p>
                      Mutual NDA execution requests and countersigned SOW documentation may be directed to{' '}
                      <a href="mailto:audit@eqinhouse.com" className="text-[#6366F1] hover:underline font-medium">
                        audit@eqinhouse.com
                      </a>.
                    </p>
                  </section>
                </>
              )}

              {activeDoc === 'security' && (
                <>
                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      1. Control Alignment Statement
                    </h3>
                    <p>
                      Equilibrium Inhouse operates as a remote engineering studio headquartered in Patna, IN serving US, CA, UK, EU, and AU B2B SaaS teams. All deployed workflows and internal access controls are engineered in alignment with SOC 2 Trust Services Criteria (Security, Availability, and Confidentiality). The Studio does not maintain a standalone external SOC 2 Type II audit report; instead, all production pipelines execute directly inside your SOC 2-certified cloud, CRM, and middleware accounts.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      2. Least-Privilege Access &amp; Secret Management
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>Access to HubSpot, Salesforce, Clay, Make, Slack, and Google/Outlook Free-Busy APIs uses scoped OAuth apps or role-restricted API tokens provisioned inside the client workspace.</li>
                      <li>System-only write locks, strict ISO picklists, monotonic lifecycle states, and field-level audit logs prevent unauthorized manual schema drift.</li>
                      <li>No long-term prospect PII is exported or stored on Studio-owned databases.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      3. Transport Security &amp; Reliability Controls
                    </h3>
                    <p>
                      All webhook traffic (<span className="font-mono text-xs text-[#0F172A]">&lt;500ms HTTP POST webhook dispatch</span>) runs over TLS 1.2+ with token/signature validation and automated 5-minute dead-letter escalation queues to prevent silent packet drops. Staging tests use synthetic identifiers (<span className="font-mono text-xs text-[#0F172A]">[EQ-TEST]</span>) exclusively.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      4. Incident &amp; Security Contact
                    </h3>
                    <p>
                      Report security questions, vendor questionnaires, or vulnerability disclosures to{' '}
                      <a href="mailto:audit@eqinhouse.com" className="text-[#6366F1] hover:underline font-medium">
                        audit@eqinhouse.com
                      </a>.
                    </p>
                  </section>
                </>
              )}

              {activeDoc === 'privacy' && (
                <>
                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      1. Data We Collect on eqinhouse.com
                    </h3>
                    <p>
                      When you submit our executive intake form, we collect the corporate contact fields you voluntarily provide: full name, work email address, derived company domain, ARR band, ACV band, CRM platform, active enrichment tools, and selected engagement stage. We also use privacy-respecting aggregate telemetry via Vercel Web Analytics (without cross-site ad tracking cookies).
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      2. How Information Is Used
                    </h3>
                    <p>
                      Intake submissions are used solely to qualify technical fit, prepare your Stage 1 Forensic Pipeline &amp; Latency Audit dossier, and schedule your 20-minute discovery call via Cal.com (Google Meet invite dispatched upon booking). Equilibrium Inhouse never sells, rents, or brokers client or prospect data to third parties.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      3. Sub-Processors &amp; Data Residency
                    </h3>
                    <p>
                      Website hosting and analytics operate on Vercel; intake routing runs via Make.com webhooks; calendar scheduling runs via Cal.com. Client-owned CRM and enrichment pipelines (HubSpot, Salesforce, Clay, Apollo, Prospeo, Clearbit, Slack) remain inside the client&apos;s own tenant accounts and vendor DPAs.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F172A]">
                      4. Retention &amp; Deletion Requests
                    </h3>
                    <p>
                      Prospective engagement submissions are retained only as long as necessary for active consultation and record-keeping. To request access, correction, or deletion of your submission data, email{' '}
                      <a href="mailto:audit@eqinhouse.com" className="text-[#6366F1] hover:underline font-medium">
                        audit@eqinhouse.com
                      </a>.
                    </p>
                  </section>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-8 py-3.5 border-t border-[#E6DFD5] bg-white flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)] shrink-0">
              <span>Equilibrium Inhouse &bull; Patna, IN &bull; Remote</span>
              <span>Effective: 2026 &bull; Press [ESC] to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
