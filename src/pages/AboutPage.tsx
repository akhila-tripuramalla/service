import { ArrowRight, Award, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const CORE_PILLARS = [
  {
    icon: Clock,
    title: 'Reliability & Punctuality',
    description:
      'Scheduled arrival windows and prepared toolkits mean your household routine stays uninterrupted from start to finish.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    description:
      'We explain the issue clearly before beginning any repair, confirm your preferences, and leave every work area spotless.',
  },
  {
    icon: Award,
    title: 'Quality Workmanship',
    description:
      'Whether wiring a switchboard, sealing a leaking joint, or installing an inverter, we use durable, safety-tested methods.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety-First Mindset',
    description:
      'Every electrical and water-line visit concludes with practical load, earthing, and leak-pressure checks.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Submit Your Request',
    detail:
      'Choose your required service online and describe the issue with a preferred date.',
  },
  {
    number: '02',
    title: 'Visit Confirmation',
    detail:
      'Our coordination desk confirms your slot and matches the right technician to your job.',
  },
  {
    number: '03',
    title: 'Careful On-Site Work',
    detail:
      'Clean inspection, clear explanation of parts needed, and precise repair or installation.',
  },
  {
    number: '04',
    title: 'Final Quality Check',
    detail:
      'We test switches, water flow, or inverter backup together with you before wrapping up.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-300 mb-2">
            About VoltNest
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Built Around Trustworthy Residential Maintenance
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            VoltNest is a dedicated home maintenance provider focused on dependable
            electrical, plumbing, inverter, and everyday repair care.
          </p>
        </div>
      </section>

      {/* Main Story Split */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <h2
                className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                One Dependable Partner for Every Home System
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Homeowners often have to coordinate separately with different technicians
                for a faulty wall socket, a leaking bathroom pipe, a tripped inverter, and
                a ceiling fan installation. VoltNest brings these essential home services
                together under one accountable roof.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our team prioritizes three simple principles on every visit: arrive when
                promised, diagnose honestly before acting, and complete the work cleanly so
                your home feels safe and well cared for.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-2xl font-bold text-navy-900 tabular-nums">14</p>
                  <p className="text-xs text-slate-600 mt-0.5">Core Home Services</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-900 tabular-nums">4</p>
                  <p className="text-xs text-slate-600 mt-0.5">Specialized Divisions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-900 tabular-nums">6 Days</p>
                  <p className="text-xs text-slate-600 mt-0.5">Weekly Support</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={siteConfig.images.aboutTeam}
                alt="VoltNest technicians checking a residential maintenance plan"
                referrerPolicy="no-referrer"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-14 sm:py-16 bg-sky-wash border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-sky-brand mb-2">
              Our Service Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              Reliability, Customer Satisfaction, and Lasting Quality
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-slate-200 rounded-xl p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-light flex items-center justify-center text-navy-900 mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-navy-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How VoltNest Works */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-sky-brand mb-2">
              Simple Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              How Every VoltNest Visit Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <p className="text-sm font-bold text-sky-brand tabular-nums mb-2">
                  {step.number}
                </p>
                <h3 className="text-base font-bold text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-navy-900 rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Ready to schedule a home maintenance visit?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book online in moments or explore all 14 electrical, plumbing, and
                inverter services.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-navy-950 bg-sky-300 hover:bg-sky-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Book a Service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
