import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Cal, { getCalApi } from '@calcom/embed-react';
import { 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  AlertTriangle, 
  Lock, 
  Mail,
  User,
  CheckCircle2
} from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

export const IntakePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const tierParam = searchParams.get('tier');

  // Multi-step progress (Step 1, 2, 3, or submitted = 4)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const webhookDispatchedRef = useRef<boolean>(false);

  // Form State - Step 1
  const [fullName, setFullName] = useState<string>('');
  const [fullNameError, setFullNameError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [arrRange, setArrRange] = useState<string>('$3M–$10M');
  const [acvRange, setAcvRange] = useState<string>('$25k–$50k');

  // Form State - Step 2 (Stack Setup)
  const [crm, setCrm] = useState<string>('Salesforce');
  const [enrichmentTools, setEnrichmentTools] = useState<string[]>(['Clay', 'Apollo']);
  type PackageTier = 'diagnostic' | 'core-engine' | 'fractional';
  const [selectedPackage, setSelectedPackage] = useState<PackageTier>(() => {
    if (tierParam === 'core-engine') return 'core-engine';
    if (tierParam === 'fractional') return 'fractional';
    return 'diagnostic';
  });

  // Derived display details for Step 3 and confirmation
  const getPackageDisplayTitle = (pkg: PackageTier) => {
    switch (pkg) {
      case 'diagnostic':
        return 'Stage 1: Forensic Pipeline & Latency Audit';
      case 'core-engine':
        return 'Stage 2: Deterministic Pipeline Deployment';
      case 'fractional':
        return 'Stage 3: Active Pipeline Safeguard Retainer';
    }
  };

  const getTimelineText = (pkg: PackageTier) => {
    switch (pkg) {
      case 'diagnostic':
        return '7-Day Sprint • 20-Minute Discovery Call';
      case 'core-engine':
        return '30-Day Sprint • 4 Locked Production Engines';
      case 'fractional':
        return 'Monthly Recurring • Async Target SLA';
    }
  };

  // Dynamic Cal link mapping based on user's selected package
  const getCalLink = (pkg: string): string => {
    const title = getPackageDisplayTitle(pkg as PackageTier) || pkg || '';
    if (title.includes('Stage 1') || title.includes('Forensic') || pkg === 'diagnostic') {
      return 'eqinhouse/diagnostic';
    }
    if (title.includes('Stage 2') || title.includes('Deterministic') || pkg === 'core-engine') {
      return 'eqinhouse/sprint';
    }
    if (title.includes('Stage 3') || title.includes('Safeguard') || pkg === 'fractional') {
      return 'eqinhouse/fractional';
    }
    return 'eqinhouse/diagnostic';
  };

  const calLink = getCalLink(selectedPackage);

  // Initialize Cal.com Embed API
  useEffect(() => {
    (async function () {
      try {
        const cal = await getCalApi();
        cal('ui', {
          theme: 'dark',
          styles: { branding: { brandColor: '#6366F1' } },
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
        cal('on', {
          action: 'bookingSuccessful',
          callback: () => {
            setIsSubmitted(true);
            try {
              confetti({
                particleCount: 60,
                spread: 60,
                origin: { y: 0.6 },
                colors: ['#1e293b', '#854d0e', '#059669', '#e6ded5'],
              });
            } catch {
              // safe fallback
            }
          },
        });
      } catch (err) {
        console.warn('Cal.com embed initialization notice:', err);
      }
    })();
  }, []);

  // Email validation
  const validateWorkEmail = (val: string) => {
    setEmail(val);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      setEmailError('Please enter a valid business email address');
      return false;
    }
    const freeDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];
    const domain = val.split('@')[1]?.toLowerCase();
    if (freeDomains.includes(domain)) {
      setEmailError('Please provide your corporate domain (e.g., name@company.com)');
      return false;
    }
    setEmailError('');
    return true;
  };

  // Toggle enrichment tools
  const toggleTool = (tool: string) => {
    if (tool === 'None') {
      setEnrichmentTools(['None']);
      return;
    }
    const filtered = enrichmentTools.filter((t) => t !== 'None');
    if (filtered.includes(tool)) {
      const next = filtered.filter((t) => t !== tool);
      setEnrichmentTools(next.length === 0 ? ['None'] : next);
    } else {
      setEnrichmentTools([...filtered, tool]);
    }
  };

  // Parse ACV range to clean integer value
  const parseAcvToNumber = (val: string): number => {
    let acvValue = 10000;
    if (val.includes('$15k–$25k') || val.includes('15k-25k')) acvValue = 20000;
    else if (val.includes('$25k–$50k') || val.includes('25k-50k')) acvValue = 35000;
    else if (val.includes('$50k–$100k+') || val.includes('50k-100k')) acvValue = 75000;
    return acvValue;
  };

  // Derived domain and company name client-side directly from work_email
  const cleanEmail = (email && typeof email === 'string') ? email.trim().toLowerCase() : '';
  const domain = cleanEmail.includes('@') ? cleanEmail.split('@')[1].trim() : '';
  const rootPart = domain ? domain.split('.')[0] : '';
  const companyNameUpper = rootPart ? rootPart.toUpperCase() : '';
  const companyNameDisplay = rootPart
    ? rootPart
        .split(/[-_]/)
        .filter(Boolean)
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(' ')
    : '';

  // Helper to compile unified payload adhering strictly to the user schema
  const getFormDataPayload = () => {
    const cleanActiveTools: string[] = Array.isArray(enrichmentTools)
      ? enrichmentTools.filter((t) => typeof t === 'string' && t.trim() !== '' && t !== 'None')
      : [];

    const acvValue = parseAcvToNumber(acvRange);

    return {
      full_name: fullName.trim(),
      work_email: cleanEmail,
      website_domain: domain,
      company_name: companyNameUpper,
      company_arr_tier: arrRange,
      average_contract_value_acv: acvValue,
      // Architectural Context
      primary_crm: (crm && crm.trim()) ? crm.trim() : 'Salesforce',
      active_tools: cleanActiveTools,
      target_package: getPackageDisplayTitle(selectedPackage),
    };
  };

  // Dispatch data to Make.com ingestion webhook
  const dispatchWebhook = async (): Promise<boolean> => {
    if (webhookDispatchedRef.current || isSubmitting) {
      return false;
    }

    setIsSubmitting(true);
    webhookDispatchedRef.current = true;

    try {
      const payload = getFormDataPayload();
      console.log('Intake Payload:', payload);

      const webhookUrl = (import.meta as any).env?.VITE_WEBHOOK_URL || 'https://hook.eu1.make.com/1i1kj99381i8ot88gqlj1vwn0vt0itku';

      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      return true;
    } catch (err) {
      console.warn('Make.com webhook ingestion notice (non-blocking):', err);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Step 2 -> Step 3 transition handler
  const handleContinueToCalendarLock = async () => {
    if (isSubmitting) return;
    await dispatchWebhook();
    setCurrentStep(3);
  };

  // Form Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStep === 1) {
      let valid = true;
      if (!fullName.trim()) {
        setFullNameError('Full name is required');
        valid = false;
      } else {
        setFullNameError('');
      }

      if (!validateWorkEmail(email)) {
        valid = false;
      }

      if (valid) {
        setCurrentStep(2);
      }
      return;
    }

    if (currentStep === 2) {
      void handleContinueToCalendarLock();
      return;
    }

    // Step 3 final submit: only dispatch if not already sent during Step 2
    if (!webhookDispatchedRef.current) {
      void dispatchWebhook();
    }

    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#1e293b', '#854d0e', '#059669', '#e6ded5'],
      });
    } catch {
      // safe fallback
    }
  };

  const progressPercent = isSubmitted 
    ? 100 
    : currentStep === 1 ? 33 
    : currentStep === 2 ? 66 
    : 100;

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      
      {/* Top Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#f3ede4] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] mb-3 font-sans">
          <ShieldCheck className="h-3.5 w-3.5 text-[#6366F1]" />
          <span>Executive Technical Intake &bull; Senior Architects Only</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif text-[var(--text-primary)] tracking-tight font-normal">
          Book Stage 1 Audit
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] font-sans">
          7-day forensic audit of your inbound pipeline, CRM schema governance, and &lt;500ms webhook dispatch.
        </p>
      </div>

      {/* Main Elevated Card */}
      <TiltCard maxTiltDeg={1.0} hoverEffect={true} className="relative rounded-2xl border border-[var(--border-subtle)] bg-[#FAF8F5] shadow-subtle overflow-hidden">
        
        {/* Accent Top Line */}
        <div className="h-1 w-full bg-[#6366F1]" />

        {/* Live Progress Bar */}
        <div className="px-6 sm:px-8 pt-6 pb-2 border-b border-[#f2ece3] font-sans">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)] mb-2">
            <span>Diagnostic Intake</span>
            <span className="text-[var(--text-primary)] font-semibold">{progressPercent}% Completed</span>
          </div>
          <div className="h-1.5 w-full bg-[#f5ede4] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#6366F1] rounded-full"
              initial={{ width: '33%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            />
          </div>
          
          {!isSubmitted && (
            <div className="flex justify-between text-xs text-[var(--text-secondary)] mt-2 font-medium">
              <span className={currentStep >= 1 ? 'text-[var(--text-primary)] font-semibold' : ''}>1. Company Profile</span>
              <span className={currentStep >= 2 ? 'text-[var(--text-primary)] font-semibold' : ''}>2. Stack &amp; CRM</span>
              <span className={currentStep >= 3 ? 'text-[#6366F1] font-semibold' : ''}>3. Calendar Lock</span>
            </div>
          )}
        </div>

        {/* Form Body or Confirmation */}
        <div className="p-6 sm:p-8 font-sans">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* =============================================================
                    STEP 1: COMPANY PROFILE (CLEAN LIGHT-MODE LAYOUT)
                   ============================================================= */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[var(--text-primary)] font-normal">
                        Step 1: Company Profile
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5 font-sans">
                        Our architectures are calibrated specifically for $3M–$30M ARR scaleups.
                      </p>
                    </div>

                    {/* 1. Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="full_name"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (fullNameError) setFullNameError('');
                          }}
                          placeholder="Sarah Connor"
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[var(--text-primary)] placeholder:text-[#a89f91] focus:outline-none transition-colors bg-white ${
                            fullNameError 
                              ? 'border-rose-500 focus:border-rose-600 ring-1 ring-rose-500/20' 
                              : 'border-[var(--border-subtle)] focus:border-[#6366F1]'
                          }`}
                        />
                        <User className="absolute right-3.5 top-3 h-4 w-4 text-[#a89f91]" />
                      </div>
                      {fullNameError ? (
                        <p className="mt-1 text-xs text-rose-700 flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>{fullNameError}</span>
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          Your dedicated lead architect point of contact.
                        </p>
                      )}
                    </div>

                    {/* 2. Work Email Address */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Work Email Address *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="work_email"
                          required
                          value={email}
                          onChange={(e) => validateWorkEmail(e.target.value)}
                          placeholder="cro@company.com"
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[var(--text-primary)] placeholder:text-[#a89f91] focus:outline-none transition-colors bg-white ${
                            emailError 
                              ? 'border-rose-500 focus:border-rose-600 ring-1 ring-rose-500/20' 
                              : 'border-[var(--border-subtle)] focus:border-[#6366F1]'
                          }`}
                        />
                        <Mail className="absolute right-3.5 top-3 h-4 w-4 text-[#a89f91]" />
                      </div>
                      {emailError ? (
                        <p className="mt-1 text-xs text-rose-700 flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>{emailError}</span>
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          Used to prepare your speed-to-lead audit dossier.
                        </p>
                      )}
                    </div>

                    {/* 3. Company ARR Range */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Current ARR Range *
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['$1M–$3M', '$3M–$10M', '$10M–$30M', '$30M+'].map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setArrRange(tier)}
                            className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                              arrRange === tier
                                ? 'bg-[#6366F1] text-white border-[#6366F1] shadow-xs font-semibold'
                                : 'bg-white border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[#faf7f3]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 4. ACV Range */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Average Contract Value (ACV) *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {[
                          { label: '<$15k (Low ROI for Custom)', val: '<$15k (Low ROI for Custom)' },
                          { label: '$15k–$25k', val: '$15k–$25k' },
                          { label: '$25k–$50k', val: '$25k–$50k' },
                          { label: '$50k–$100k+', val: '$50k–$100k+' },
                        ].map((item) => (
                          <button
                            type="button"
                            key={item.val}
                            onClick={() => setAcvRange(item.val)}
                            className={`py-2.5 px-3 rounded-lg text-xs font-medium border text-left transition-all cursor-pointer ${
                              acvRange === item.val
                                ? 'bg-[#6366F1] text-white border-[#6366F1] shadow-xs font-semibold'
                                : 'bg-white border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[#faf7f3]'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      {acvRange.includes('<$15k') && (
                        <div className="mt-2.5 p-3 rounded-lg bg-[#fefce8] border border-[#fef08a] text-xs text-[#854d0e]">
                          <div className="font-semibold mb-0.5 flex items-center gap-1">
                            <AlertTriangle className="h-3.5 w-3.5 text-[#ca8a04]" />
                            <span>Enterprise Advisory:</span>
                          </div>
                          Our custom RevOps engineering is calibrated for $15k+ ACVs and Western-incorporated entities (US, CA, UK, EU, AU) using USD/EUR/GBP billing.
                        </div>
                      )}
                    </div>

                    {/* Next Button */}
                    <div className="pt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          let valid = true;
                          if (!fullName.trim()) {
                            setFullNameError('Full name is required');
                            valid = false;
                          } else {
                            setFullNameError('');
                          }

                          if (!validateWorkEmail(email)) {
                            valid = false;
                          }

                          if (valid) {
                            setCurrentStep(2);
                          }
                        }}
                        className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs font-medium text-white bg-[#6366F1] hover:bg-[#4f46e5] transition-colors shadow-xs cursor-pointer"
                      >
                        <span>Continue to Stack Setup</span>
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* =============================================================
                    STEP 2: STACK SETUP
                   ============================================================= */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[var(--text-primary)] font-normal">
                        Step 2: Stack Architecture
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        Select your current CRM and enrichment middleware tools.
                      </p>
                    </div>

                    {/* Primary CRM */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Primary CRM of Record
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Salesforce', 'HubSpot', 'Other'].map((c) => (
                          <button
                            type="button"
                            key={c}
                            onClick={() => setCrm(c)}
                            className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                              crm === c
                                ? 'bg-[#6366F1] text-white border-[#6366F1] shadow-xs font-semibold'
                                : 'bg-white border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[#faf7f3]'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Middleware in use */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Active Enrichment &amp; Middleware (Select all that apply)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {['Clay', 'Make', 'Zapier', 'Apollo', 'ZoomInfo', 'None'].map((tool) => {
                          const isSelected = enrichmentTools.includes(tool);
                          return (
                            <button
                              type="button"
                              key={tool}
                              onClick={() => toggleTool(tool)}
                              className={`py-2 px-3 rounded-lg text-xs font-medium border flex items-center justify-between transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-indigo-50 border-indigo-200 text-[#6366F1] font-semibold'
                                  : 'bg-white border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[#faf7f3]'
                              }`}
                            >
                              <span>{tool}</span>
                              {isSelected && <Check className="h-3.5 w-3.5 text-[#6366F1]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Target Sprint Package */}
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-1.5">
                        Target Engagement Package
                      </label>
                      <select
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value as PackageTier)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-medium focus:outline-none focus:border-[#6366F1] bg-white cursor-pointer"
                      >
                        <option value="diagnostic">
                          Stage 1: Forensic Pipeline &amp; Latency Audit ($3,500 Fixed &bull; 7-Day Sprint)
                        </option>
                        <option value="core-engine">
                          Stage 2: Deterministic Pipeline Deployment ($12,500 Fixed &bull; 30-Day Sprint)
                        </option>
                        <option value="fractional">
                          Stage 3: Active Pipeline Safeguard Retainer ($6,500/mo Recurring)
                        </option>
                      </select>
                      <p className="mt-1.5 text-[11px] font-mono text-[var(--text-secondary)]">
                        Western-incorporated entities (US, CA, UK, EU, AU) &bull; USD/EUR/GBP via Skydo US ACH/Fedwire (Primary) or Skydo International SWIFT (Secondary).
                      </p>
                    </div>

                    {/* Nav buttons */}
                    <div className="pt-3 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] bg-white cursor-pointer"
                      >
                        <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={handleContinueToCalendarLock}
                        className="inline-flex items-center px-5 py-2.5 rounded-lg text-xs font-medium text-white bg-[#6366F1] hover:bg-[#4f46e5] transition-colors shadow-xs disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="inline-block h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin mr-1.5" />
                            <span>Securing Priority Routing...</span>
                          </>
                        ) : (
                          <>
                            <span>Continue to Calendar Lock</span>
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* =============================================================
                    STEP 3: CONDITIONAL CONFIRMATION VIEW (GATED BY ACV >= $25k)
                   ============================================================= */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 sm:mt-8 space-y-6"
                  >
                    {parseAcvToNumber(acvRange) >= 25000 ? (
                      /* -------------------------------------------------------------
                         HIGH-TIER GATE (ACV >= $25,000): LIVE CAL.COM SCHEDULING
                         ------------------------------------------------------------- */
                      <>
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-50 border border-indigo-200 text-[#6366F1] text-[11px] font-semibold font-mono uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] animate-pulse" />
                            <span>PRIORITY_ROUTING: ACTIVE</span>
                          </div>
                          <h2 className="font-serif text-2xl sm:text-3xl text-[#000000] font-normal leading-snug tracking-tight">
                            Select Your 20-Minute Discovery Call
                          </h2>
                          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed pt-1 font-sans">
                            Choose a time with our systems team below. Pre-filled with your intake parameters.
                          </p>
                        </div>

                        {/* Audit Parameters Summary Card */}
                        <div className="p-5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs space-y-3 font-sans">
                          <div className="flex items-center justify-between pb-2.5 border-b border-[#F1F5F9] text-[11px] font-mono">
                            <span className="text-[var(--text-secondary)] font-semibold uppercase tracking-wider">
                              AUDIT_PARAMETERS // SPECIFICATION
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-700 font-medium">
                              VERIFIED INPUTS
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            {/* Field 1: Lead Contact */}
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Lead Contact
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono truncate" title={fullName || email}>
                                {fullName ? `${fullName} (${email})` : email}
                              </div>
                            </div>

                            {/* Field 2: Revenue Tier */}
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Revenue Tier
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono">
                                {arrRange} ARR
                              </div>
                            </div>

                            {/* Field 3: Primary CRM */}
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Primary CRM
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono">
                                {crm}
                              </div>
                            </div>

                            {/* Field 4: Selected Package */}
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Selected Package
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono truncate" title={getPackageDisplayTitle(selectedPackage)}>
                                {getPackageDisplayTitle(selectedPackage)}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Embedded Scheduling Engine with Live Cal.com */}
                        <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs p-5 sm:p-6 font-sans space-y-4">
                          {/* Practice Lead Card Header */}
                          <div className="flex items-center justify-between pb-3.5 border-b border-[#E2E8F0]">
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <div className="h-9 w-9 rounded-xl bg-[#0F172A] border border-[#1E293B] text-white flex items-center justify-center font-bold text-xs font-mono shadow-xs">
                                  AR
                                </div>
                                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#059669] ring-2 ring-white" />
                              </div>
                              <div>
                                <div className="font-semibold text-xs sm:text-sm text-[#0F172A]">
                                  Abhinav Raj <span className="text-[#64748B] font-medium">(Principal Systems Architect)</span>
                                </div>
                                <div className="text-[11px] text-[#64748B] mt-0.5">
                                  20-Minute Discovery Call &bull; Stage 1 Audit Briefing
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#047857]/[0.08] text-[#047857] border border-[#047857]/20 text-[10px] sm:text-[11px] font-semibold font-mono uppercase tracking-wider">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]"></span>
                              </span>
                              <span>LIVE CALENDAR</span>
                            </div>
                          </div>

                          {/* Dynamic Cal.com Inline Embed */}
                          <div className="w-full min-h-[650px] rounded-xl bg-[#0F172A] border border-[#1E293B] shadow-xl overflow-hidden p-1 sm:p-2">
                            <Cal
                              key={calLink}
                              calLink={calLink}
                              style={{ width: '100%', height: '100%', minHeight: '650px', overflow: 'auto' }}
                              config={{
                                name: fullName || companyNameDisplay || 'Executive Lead',
                                email: cleanEmail,
                                theme: 'dark',
                                layout: 'month_view',
                              }}
                            />
                          </div>
                        </div>

                        {/* Navigation Actions */}
                        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] bg-white hover:bg-[#FAF8F5] transition-all shadow-2xs active:scale-98 cursor-pointer font-mono"
                          >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            <span>Back to Stack Setup</span>
                          </button>

                          <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-1.5">
                            <Lock className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                            <span>Direct integration with Cal.com &bull; Calendar invite + Google Meet link dispatched instantly</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* -------------------------------------------------------------
                         MID-MARKET / FALLBACK (ACV < $25,000): CONFIRMATION CARD
                         ------------------------------------------------------------- */
                      <div className="space-y-6">
                        {/* Success Header Card */}
                        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs text-center space-y-4 font-sans">
                          {/* Green Checkmark Badge */}
                          <div className="h-12 w-12 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
                            <CheckCircle2 className="h-6 w-6" />
                          </div>

                          <div className="space-y-1.5">
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold font-mono uppercase tracking-wider">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              <span>SUBMISSION CONFIRMED</span>
                            </div>
                            <h2 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)] font-normal tracking-tight">
                              Intake Parameters Received
                            </h2>
                          </div>

                          <p className="text-sm sm:text-base text-[var(--text-primary)] max-w-lg mx-auto leading-relaxed">
                            Thank you {fullName ? <span className="font-semibold">{fullName}</span> : ''} for submitting your architecture profile for{' '}
                            <span className="font-semibold text-[#0F172A]">{companyNameDisplay || 'your company'}</span>. We’ve sent our complete Inbound Speed-to-Lead &amp; Data Latency Diagnostic Framework directly to{' '}
                            <span className="font-semibold text-[#0F172A] font-mono text-xs sm:text-sm">{cleanEmail || email}</span>.
                          </p>

                          <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0] text-xs text-[var(--text-secondary)] text-left leading-relaxed">
                            <span className="font-semibold text-[var(--text-primary)] block mb-0.5 font-mono text-[11px] uppercase tracking-wider">
                              Next Step Review Protocol
                            </span>
                            Our engineering team reviews submissions against our pipeline benchmarks. If you have questions about your current CRM plumbing, feel free to reply directly to that email.
                          </div>

                          {/* Action Button */}
                          <div className="pt-2 flex justify-center">
                            <Link
                              to="/"
                              className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#181a20] hover:bg-[#2c2f38] transition-all shadow-xs"
                            >
                              <ArrowLeft className="mr-2 h-4 w-4" />
                              <span>Back to Overview</span>
                            </Link>
                          </div>
                        </div>

                        {/* Parameters Summary Card */}
                        <div className="p-5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs space-y-3 font-sans">
                          <div className="flex items-center justify-between pb-2.5 border-b border-[#F1F5F9] text-[11px] font-mono">
                            <span className="text-[var(--text-secondary)] font-semibold uppercase tracking-wider">
                              SUBMITTED_PROFILE // OVERVIEW
                            </span>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-[10px] text-emerald-700 font-medium border border-emerald-200">
                              SYNCHRONIZED
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Company / Domain
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono truncate">
                                {companyNameDisplay || domain || 'Direct Intake'}
                              </div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Contract ACV Tier
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono">
                                {acvRange}
                              </div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                CRM Ecosystem
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono">
                                {crm}
                              </div>
                            </div>
                            <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0]/80">
                              <div className="text-[11px] font-mono text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                                Annual ARR Tier
                              </div>
                              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] font-mono">
                                {arrRange} ARR
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

              </form>
            ) : (
              /* =============================================================
                  EXECUTIVE CONFIRMATION CARD
                 ============================================================= */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center pb-2">
                  <div className="h-12 w-12 mx-auto rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#6366F1] mb-3 shadow-xs">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-3xl text-[var(--text-primary)] font-normal">
                    Architecture Slot Locked
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    Your technical intake is locked and routed directly to Abhinav Raj (Principal Systems Architect).
                  </p>
                </div>

                {/* Confirmation Summary */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3 text-xs font-sans">
                  <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                    <span className="text-[var(--text-secondary)] font-mono text-[11px]">Organization Contact:</span>
                    <span className="font-semibold text-[#0F172A] font-mono">{fullName ? `${fullName} (${email})` : email}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                    <span className="text-[var(--text-secondary)] font-mono text-[11px]">Selected Engagement:</span>
                    <span className="font-semibold text-[#0F172A] font-mono">{getPackageDisplayTitle(selectedPackage)}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                    <span className="text-[var(--text-secondary)] font-mono text-[11px]">Turnaround Timeline:</span>
                    <span className="font-semibold text-[#0F172A] font-mono">{getTimelineText(selectedPackage)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)] font-mono text-[11px]">Assigned Practice Lead:</span>
                    <span className="font-semibold text-[#0F172A] font-mono">Abhinav Raj (Principal Systems Architect)</span>
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      webhookDispatchedRef.current = false;
                      setCurrentStep(1);
                    }}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline cursor-pointer"
                  >
                    Submit another intake
                  </button>

                  <Link
                    to="/stack"
                    className="inline-flex items-center px-4 py-2 rounded-lg font-medium text-[var(--text-primary)] bg-white border border-[var(--border-subtle)] hover:bg-[#faf7f3] transition-colors shadow-xs"
                  >
                    <span>Inspect Our Architectural Stack</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </TiltCard>
    </div>
  );
};
