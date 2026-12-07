import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { ServiceCard } from '../components/ServiceCard';
import { siteConfig } from '../config/siteConfig';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import { PageRoute, ServiceCategoryId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
  onBookService: (serviceTitle: string) => void;
}

const CATEGORY_ICONS: Record<ServiceCategoryId, typeof Zap> = {
  electrical: Zap,
  plumbing: Droplets,
  inverter: BatteryCharging,
  'home-repairs': Wrench,
};

export function HomePage({
  onNavigate,
  onSelectCategory,
  onBookService,
}: HomePageProps) {
  // Highlight one flagship service from each of the 4 categories
  const featuredServices = [
    SERVICES_LIST.find((s) => s.id === 'electrical-wiring'),
    SERVICES_LIST.find((s) => s.id === 'pipe-leakage-repairs'),
    SERVICES_LIST.find((s) => s.id === 'inverter-installation'),
    SERVICES_LIST.find((s) => s.id === 'appliance-installation'),
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-navy-950 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={siteConfig.images.hero}
            alt="VoltNest technician inspecting a modern residential electrical panel"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/82 to-navy-900/45"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-300 tracking-tight mb-4">
              VoltNest · Home Electrical &amp; Plumbing Solutions
            </p>
            <h1
              className="text-white font-bold tracking-tight leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Your Home, Our Responsibility
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl mb-8">
              Reliable Electrical, Plumbing and Repair Services.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-sky-brand hover:bg-sky-600 rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                Book a Service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Service Pillars Strip */}
      <section className="bg-sky-wash border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-brand transition-colors duration-150 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-light flex items-center justify-center text-navy-900">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-navy-900 group-hover:text-sky-brand transition-colors mb-1.5">
                    {category.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {category.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-sky-brand mb-2">
                Core Residential Care
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Everyday Electrical, Plumbing &amp; Inverter Work Done Properly
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-sky-brand transition-colors whitespace-nowrap shrink-0"
            >
              View All 14 Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBookService={onBookService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Reliability & Standards Section (Split 2-Column) */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <img
                src={siteConfig.images.aboutTeam}
                alt="VoltNest maintenance technicians reviewing a residential inspection checklist"
                referrerPolicy="no-referrer"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-sky-brand mb-2">
                Why Homeowners Choose VoltNest
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Dependable Technicians, Clear Scope, Neat Handover
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Home repairs should never leave you guessing. From tracing a hidden
                wiring fault to installing a water motor or servicing your backup
                inverter, VoltNest follows a structured checklist for every visit.
              </p>

              <ul className="space-y-3.5 mb-8">
                {[
                  'Trained specialists for electrical, plumbing, inverter, and household repairs',
                  'Thorough safety checks on earthing, circuit load, and water pressure joints',
                  'Respectful in-home conduct with clean post-repair workspace tidy-up',
                  'Simple online booking and direct WhatsApp or phone support',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-5 h-5 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  About VoltNest
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-900 rounded-lg transition-colors whitespace-nowrap"
                >
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Booking Callout Band */}
      <section className="bg-navy-900 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2"
              style={{ textWrap: 'balance' }}
            >
              Need an Electrician, Plumber, or Inverter Technician?
            </h2>
            <p className="text-slate-300 text-base">
              Pick your service, choose a preferred date, and submit your request in
              under a minute.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-navy-950 bg-sky-300 hover:bg-sky-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Book a Service
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
