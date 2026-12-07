import { Mail, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { PageRoute, ServiceCategoryId } from '../types';
import { VoltNestLogo } from './VoltNestLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Mission */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus-visible:rounded-md"
              aria-label="VoltNest Home"
            >
              <VoltNestLogo variant="light" />
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Home Electrical &amp; Plumbing Solutions built around dependable
              workmanship, clear communication, and clean residential care.
            </p>
            <p className="text-xs text-slate-400">{siteConfig.contact.serviceHours}</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-slate-300 hover:text-sky-300 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-slate-300 hover:text-sky-300 transition-colors"
                >
                  All Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-slate-300 hover:text-sky-300 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="text-slate-300 hover:text-sky-300 transition-colors"
                >
                  Book a Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-slate-300 hover:text-sky-300 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services List */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="text-slate-300 hover:text-sky-300 transition-colors text-left"
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-slate-300 hover:text-sky-300 transition-colors tabular-nums"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-slate-300 hover:text-sky-300 transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-400">{siteConfig.contact.addressLine}</span>
              </li>
            </ul>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-navy-950 bg-sky-300 hover:bg-sky-200 rounded-lg transition-colors whitespace-nowrap"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.brandFullTitle}. All rights reserved.
          </p>
          <p>Home Maintenance · Electrical · Plumbing · Inverter Care</p>
        </div>
      </div>
    </footer>
  );
}
