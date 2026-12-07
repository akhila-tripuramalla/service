export type PageRoute = 'home' | 'services' | 'about' | 'booking' | 'contact';

export type ServiceCategoryId =
  | 'electrical'
  | 'plumbing'
  | 'inverter'
  | 'home-repairs';

export interface ServiceCategoryInfo {
  id: ServiceCategoryId;
  name: string;
  shortName: string;
  summary: string;
}

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  categoryLabel: string;
  indexNumber: string;
  title: string;
  description: string;
  typicalVisitTime: string;
  imageSrc: string;
  imageAlt: string;
  imageObjectPosition?: string;
}

export interface BookingFormData {
  customerName: string;
  mobileNumber: string;
  address: string;
  selectedService: string;
  preferredDate: string;
  problemDescription: string;
}

export interface BookingRecord extends BookingFormData {
  referenceId: string;
  submittedAt: string;
  status: 'received';
}

export interface ContactEnquiryData {
  name: string;
  contactInfo: string;
  topic: string;
  message: string;
}

export interface ContactEnquiryRecord extends ContactEnquiryData {
  referenceId: string;
  submittedAt: string;
  status: 'received';
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
