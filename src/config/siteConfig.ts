export const siteConfig = {
  brandName: 'VoltNest',
  brandFullTitle: 'VoltNest – Home Electrical & Plumbing Solutions',
  tagline: 'Reliable Electrical, Plumbing and Repair Services.',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  contact: {
    // Non-real placeholder values ready to be replaced via environment variables or CMS config
    phoneDisplay: import.meta.env.VITE_CONTACT_PHONE_DISPLAY || '+00 0000 000 000',
    phoneHref: import.meta.env.VITE_CONTACT_PHONE_HREF || 'tel:+000000000000',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '000000000000',
    email: import.meta.env.VITE_CONTACT_EMAIL || 'support@voltnest.example',
    addressLine:
      import.meta.env.VITE_BUSINESS_ADDRESS ||
      'Sample Service Center Address (Update in siteConfig)',
    serviceHours: 'Mon – Sat · 8:00 AM – 8:00 PM',
    emergencyNote: 'Same-day residential slots subject to technician availability',
  },
  images: {
    hero: '/src/assets/images/hero_home_service_1796637555898.jpg',
    electrical: '/src/assets/images/service_electrical_1796637556459.jpg',
    plumbing: '/src/assets/images/service_plumbing_1796637556005.jpg',
    inverter: '/src/assets/images/service_inverter_1796637556839.jpg',
    homeRepairs: '/src/assets/images/service_home_repairs_1796637556883.jpg',
    aboutTeam: '/src/assets/images/about_voltnest_team_1796637557602.jpg',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hello VoltNest, I would like to enquire about a home electrical or plumbing service.';
  const text = encodeURIComponent(customMessage || defaultMessage);
  const digitsOnly = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${text}`;
}
