import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  MessageSquare,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import { getSavedBookings, submitBookingRequest } from '../services/apiService';
import { BookingFormData, BookingRecord } from '../types';

interface BookingPageProps {
  preselectedService: string;
}

type FormErrors = Partial<Record<keyof BookingFormData, string>>;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingPage({ preselectedService }: BookingPageProps) {
  const todayStr = getTodayDateString();

  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    mobileNumber: '',
    address: '',
    selectedService: preselectedService || '',
    preferredDate: '',
    problemDescription: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);
  const [recentBookings, setRecentBookings] = useState<BookingRecord[]>(() =>
    getSavedBookings()
  );

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        selectedService: preselectedService,
      }));
      setErrors((prev) => ({ ...prev, selectedService: undefined }));
      setConfirmedRecord(null);
    }
  }, [preselectedService]);

  const validateForm = (values: BookingFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.customerName.trim() || values.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = values.mobileNumber.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid mobile number (7–15 digits).';
    }

    if (!values.address.trim() || values.address.trim().length < 6) {
      nextErrors.address = 'Please enter your complete residential address.';
    }

    if (!values.selectedService) {
      nextErrors.selectedService = 'Please select the service you need.';
    }

    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred service date.';
    } else if (values.preferredDate < todayStr) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    if (
      !values.problemDescription.trim() ||
      values.problemDescription.trim().length < 10
    ) {
      nextErrors.problemDescription =
        'Please describe the issue briefly (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const response = await submitBookingRequest({
      customerName: formData.customerName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      address: formData.address.trim(),
      selectedService: formData.selectedService,
      preferredDate: formData.preferredDate,
      problemDescription: formData.problemDescription.trim(),
    });

    setIsSubmitting(false);

    if (!response.ok || !response.data) {
      setSubmitError(
        response.error || 'Unable to submit your request. Please try again.'
      );
      return;
    }

    setConfirmedRecord(response.data);
    setRecentBookings(getSavedBookings());
  };

  const handleResetForNewBooking = () => {
    setConfirmedRecord(null);
    setFormData({
      customerName: '',
      mobileNumber: '',
      address: '',
      selectedService: '',
      preferredDate: '',
      problemDescription: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-300 mb-2">
            Service Enquiry &amp; Scheduling
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Book a Home Service Visit
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Share your service requirement and preferred date below. All fields are
            validated so our dispatch team receives complete details immediately.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Booking Form / Confirmation Column */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {confirmedRecord ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 p-4 bg-sky-wash border border-sky-200 rounded-lg">
                    <CheckCircle2
                      className="w-6 h-6 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-lg font-bold text-navy-900">
                        Service Request Submitted
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Thank you, {confirmedRecord.customerName}. Your request has been
                        logged under reference{' '}
                        <span className="font-semibold text-navy-900 tabular-nums">
                          {confirmedRecord.referenceId}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
                    <div>
                      <dt className="text-slate-500">Selected Service</dt>
                      <dd className="font-semibold text-navy-900 mt-0.5">
                        {confirmedRecord.selectedService}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Preferred Date</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums mt-0.5">
                        {confirmedRecord.preferredDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Mobile Number</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums mt-0.5">
                        {confirmedRecord.mobileNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Service Address</dt>
                      <dd className="font-semibold text-navy-900 mt-0.5">
                        {confirmedRecord.address}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-slate-500">Problem Description</dt>
                      <dd className="text-slate-800 mt-0.5">
                        {confirmedRecord.problemDescription}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello VoltNest, my booking reference is ${confirmedRecord.referenceId}. Service: ${confirmedRecord.selectedService}, Preferred Date: ${confirmedRecord.preferredDate}, Name: ${confirmedRecord.customerName}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      Share Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForNewBooking}
                      className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-900 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-navy-900">
                      Customer &amp; Service Details
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      All fields marked with * are required.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="booking-name"
                        name="customerName"
                        type="text"
                        required
                        value={formData.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? 'booking-name-error' : undefined
                        }
                        placeholder="Enter your full name"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.customerName
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-sky-brand'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="booking-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="booking-mobile"
                        name="mobileNumber"
                        type="tel"
                        required
                        value={formData.mobileNumber}
                        onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={
                          errors.mobileNumber ? 'booking-mobile-error' : undefined
                        }
                        placeholder="Enter contact mobile number"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.mobileNumber
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-sky-brand'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p
                          id="booking-mobile-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Address *
                    </label>
                    <textarea
                      id="booking-address"
                      name="address"
                      rows={2}
                      required
                      value={formData.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? 'booking-address-error' : undefined
                      }
                      placeholder="House / flat number, street, apartment or landmark"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                        errors.address
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-sky-brand'
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="booking-address-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Select Service *
                      </label>
                      <select
                        id="booking-service"
                        name="selectedService"
                        required
                        value={formData.selectedService}
                        onChange={(e) =>
                          handleFieldChange('selectedService', e.target.value)
                        }
                        aria-invalid={Boolean(errors.selectedService)}
                        aria-describedby={
                          errors.selectedService ? 'booking-service-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none ${
                          errors.selectedService
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-sky-brand'
                        }`}
                      >
                        <option value="">Choose a service...</option>
                        {SERVICE_CATEGORIES.map((category) => (
                          <optgroup key={category.id} label={category.name}>
                            {SERVICES_LIST.filter(
                              (item) => item.categoryId === category.id
                            ).map((item) => (
                              <option key={item.id} value={item.title}>
                                {item.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.selectedService && (
                        <p
                          id="booking-service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.selectedService}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <input
                          id="booking-date"
                          name="preferredDate"
                          type="date"
                          required
                          min={todayStr}
                          value={formData.preferredDate}
                          onChange={(e) =>
                            handleFieldChange('preferredDate', e.target.value)
                          }
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={
                            errors.preferredDate ? 'booking-date-error' : undefined
                          }
                          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 tabular-nums focus:outline-none ${
                            errors.preferredDate
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-300 focus:border-sky-brand'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p
                          id="booking-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-description"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Problem Description *
                    </label>
                    <textarea
                      id="booking-description"
                      name="problemDescription"
                      rows={4}
                      required
                      value={formData.problemDescription}
                      onChange={(e) =>
                        handleFieldChange('problemDescription', e.target.value)
                      }
                      aria-invalid={Boolean(errors.problemDescription)}
                      aria-describedby={
                        errors.problemDescription
                          ? 'booking-description-error'
                          : undefined
                      }
                      placeholder="Briefly describe the fault, fixture location, or appliance details..."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                        errors.problemDescription
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-sky-brand'
                      }`}
                    />
                    {errors.problemDescription && (
                      <p
                        id="booking-description-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.problemDescription}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand disabled:opacity-60 rounded-lg transition-colors"
                    >
                      <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                      {isSubmitting ? 'Submitting Request...' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar Column */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-lg font-bold text-navy-900 mb-4">
                  Before Your Technician Arrives
                </h2>
                <ul className="space-y-3.5 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <Calendar
                      className="w-4 h-4 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Select your preferred date and our coordinator will confirm an exact
                      time window.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Technicians carry standard diagnostic tools for electrical, plumbing,
                      and inverter checks.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageSquare
                      className="w-4 h-4 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Need quick help? Use our WhatsApp enquiry option for urgent questions.
                    </span>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors whitespace-nowrap"
                  >
                    WhatsApp Enquiry
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center px-4 py-2 text-xs font-semibold text-navy-900 bg-sky-wash border border-sky-200 hover:border-sky-brand rounded-lg transition-colors whitespace-nowrap tabular-nums"
                  >
                    Call {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <h2 className="text-base font-bold text-navy-900 mb-3">
                    Recent Requests ({recentBookings.length})
                  </h2>
                  <div className="divide-y divide-slate-100">
                    {recentBookings.slice(0, 3).map((item) => (
                      <div key={item.referenceId} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-sky-brand tabular-nums">
                            {item.referenceId}
                          </span>
                          <span className="tabular-nums">{item.preferredDate}</span>
                        </div>
                        <p className="text-sm font-semibold text-navy-900 mt-1">
                          {item.selectedService}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                          {item.customerName} · {item.address}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
