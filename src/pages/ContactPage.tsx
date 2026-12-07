import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { submitContactEnquiry } from '../services/apiService';
import { ContactEnquiryData, ContactEnquiryRecord } from '../types';

type ContactErrors = Partial<Record<keyof ContactEnquiryData, string>>;

export function ContactPage() {
  const [formData, setFormData] = useState<ContactEnquiryData>({
    name: '',
    contactInfo: '',
    topic: 'General Service Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ContactEnquiryRecord | null>(
    null
  );

  const validate = (values: ContactEnquiryData): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.contactInfo.trim() || values.contactInfo.trim().length < 5) {
      nextErrors.contactInfo = 'Please provide a valid phone number or email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter your enquiry message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof ContactEnquiryData, value: string) => {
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
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const response = await submitContactEnquiry({
      name: formData.name.trim(),
      contactInfo: formData.contactInfo.trim(),
      topic: formData.topic,
      message: formData.message.trim(),
    });

    setIsSubmitting(false);

    if (!response.ok || !response.data) {
      setSubmitError(
        response.error || 'Could not send enquiry. Please try again shortly.'
      );
      return;
    }

    setSubmittedRecord(response.data);
  };

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-300 mb-2">
            Reach VoltNest Support
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Contact Us
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Connect with VoltNest directly via WhatsApp, phone, or our customer enquiry
            form for home maintenance questions and scheduling support.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Contact Details & Quick Action Buttons */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-1.5">
                    Contact Details
                  </h2>
                  <p className="text-sm text-slate-600">
                    Placeholder contact channels configured in site settings for easy
                    production rollout.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center text-navy-900 shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Phone Support</p>
                      <p className="text-slate-600 tabular-nums">
                        {siteConfig.contact.phoneDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center text-navy-900 shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sky-brand hover:underline break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center text-navy-900 shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Service Hub</p>
                      <p className="text-slate-600">{siteConfig.contact.addressLine}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center text-navy-900 shrink-0">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Operating Hours</p>
                      <p className="text-slate-600">{siteConfig.contact.serviceHours}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {siteConfig.contact.emergencyNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Enquiry & Phone Contact Buttons */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-navy-900 bg-sky-wash border border-sky-200 hover:border-sky-brand rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call Support
                  </a>
                </div>
              </div>
            </div>

            {/* Customer Enquiry Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submittedRecord ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 p-4 bg-sky-wash border border-sky-200 rounded-lg">
                    <CheckCircle2
                      className="w-6 h-6 text-sky-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-lg font-bold text-navy-900">
                        Enquiry Sent Successfully
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Thank you, {submittedRecord.name}. Your message has been recorded
                        under reference{' '}
                        <span className="font-semibold text-navy-900 tabular-nums">
                          {submittedRecord.referenceId}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm space-y-2">
                    <p>
                      <span className="text-slate-500">Topic:</span>{' '}
                      <span className="font-semibold text-navy-900">
                        {submittedRecord.topic}
                      </span>
                    </p>
                    <p>
                      <span className="text-slate-500">Contact:</span>{' '}
                      <span className="font-semibold text-navy-900">
                        {submittedRecord.contactInfo}
                      </span>
                    </p>
                    <p className="text-slate-700 pt-1">{submittedRecord.message}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setFormData({
                        name: '',
                        contactInfo: '',
                        topic: 'General Service Enquiry',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand rounded-lg transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-navy-900">
                      Customer Enquiry Form
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Have a question about wiring, plumbing fittings, or inverter upkeep?
                      Send us a message.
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
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Enter your name"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.name
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-sky-brand'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Phone or Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={formData.contactInfo}
                        onChange={(e) => handleFieldChange('contactInfo', e.target.value)}
                        aria-invalid={Boolean(errors.contactInfo)}
                        aria-describedby={
                          errors.contactInfo ? 'contact-info-error' : undefined
                        }
                        placeholder="Mobile number or email address"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                          errors.contactInfo
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-sky-brand'
                        }`}
                      />
                      {errors.contactInfo && (
                        <p
                          id="contact-info-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contactInfo}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => handleFieldChange('topic', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-sky-brand focus:outline-none"
                    >
                      <option value="General Service Enquiry">
                        General Service Enquiry
                      </option>
                      <option value="Electrical Services">Electrical Services</option>
                      <option value="Plumbing Services">Plumbing Services</option>
                      <option value="Inverter Services">Inverter Services</option>
                      <option value="Home Repairs & Appliances">
                        Home Repairs &amp; Appliances
                      </option>
                      <option value="Follow-up on Existing Booking">
                        Follow-up on Existing Booking
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Write your question or service enquiry here..."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                        errors.message
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-sky-brand'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-navy-900 hover:bg-sky-brand disabled:opacity-60 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
