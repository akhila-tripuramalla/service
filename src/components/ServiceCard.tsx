import { ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';
import { ServiceImage } from './ServiceImage';

interface ServiceCardProps {
  service: ServiceItem;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceCard({ service, onBookService }: ServiceCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-colors duration-200 hover:border-sky-brand/50">
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <ServiceImage
          src={service.imageSrc}
          alt={service.imageAlt}
          categoryId={service.categoryId}
          title={service.title}
          objectPosition={service.imageObjectPosition}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-brand mb-2">
          <span>{service.categoryLabel}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="tabular-nums text-slate-500">{service.indexNumber}</span>
        </div>

        <h3 className="text-lg font-bold text-navy-900 tracking-tight mb-2">
          {service.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
          {service.description}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {service.typicalVisitTime}
          </span>
          <button
            type="button"
            onClick={() => onBookService(service.title)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book Now
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
