import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import { ServiceCategoryId } from '../types';

interface ServicesPageProps {
  activeCategory: ServiceCategoryId | 'all';
  onCategoryChange: (category: ServiceCategoryId | 'all') => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServicesPage({
  activeCategory,
  onCategoryChange,
  onBookService,
}: ServicesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    return SERVICES_LIST.filter((service) => {
      const matchesCategory =
        activeCategory === 'all' || service.categoryId === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        service.title.toLowerCase().includes(normalizedQuery) ||
        service.description.toLowerCase().includes(normalizedQuery) ||
        service.categoryLabel.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, normalizedQuery]);

  const categoriesToRender = useMemo(() => {
    if (activeCategory !== 'all') {
      return SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);
    }
    return SERVICE_CATEGORIES;
  }, [activeCategory]);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-300 mb-2">
            Complete Residential Service Catalog
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Home Maintenance &amp; Repair Services
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Browse our 14 core electrical, plumbing, inverter, and general home repair
            services. Select any card to book a visit with that service pre-filled.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="bg-sky-wash border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-sky-brand hover:text-navy-900'
              }`}
            >
              All Services ({SERVICES_LIST.length})
            </button>
            {SERVICE_CATEGORIES.map((category) => {
              const count = SERVICES_LIST.filter(
                (s) => s.categoryId === category.id
              ).length;
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-sky-brand hover:text-navy-900'
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wiring, tap, inverter..."
              aria-label="Search services"
              className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-sky-brand focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Services Grid grouped by Category */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 px-6 bg-slate-50 border border-slate-200 rounded-xl">
              <h2 className="text-lg font-bold text-navy-900 mb-2">
                No matching services found
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Try clearing your search filter or switching back to all services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onCategoryChange('all');
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors"
              >
                Show All Services
              </button>
            </div>
          ) : (
            categoriesToRender.map((category, idx) => {
              const items = filteredServices.filter(
                (s) => s.categoryId === category.id
              );
              if (items.length === 0) return null;

              const displayNumber =
                activeCategory === 'all'
                  ? `0${idx + 1}`
                  : `0${SERVICE_CATEGORIES.findIndex((c) => c.id === category.id) + 1}`;

              return (
                <div key={category.id}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-7 border-b border-slate-200">
                    <div>
                      <h2 className="text-2xl font-bold text-navy-900 tracking-tight">
                        {displayNumber}. {category.name}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                        {category.summary}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                      {items.length} {items.length === 1 ? 'service' : 'services'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {items.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        onBookService={onBookService}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
