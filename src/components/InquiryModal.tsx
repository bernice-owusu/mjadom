import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';
import { useDialog } from '../hooks/useDialog';

const INQUIRY_ENDPOINT = import.meta.env.VITE_INQUIRY_ENDPOINT as
  | string
  | undefined;

const INQUIRY_RECIPIENTS = [
  'adjoa.dev@gmail.com',
  'jamal.mustapha@mjadomlimited.com',
  'thomas.baafi@mjadomlimited.com',
  'afua.sarpong@mjadomlimited.com',
].join(',');

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetProduct?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  presetProduct = '',
}) => {
  const [formData, setFormData] = useState({
    companyName: '',
    country: 'Ghana',
    contactPerson: '',
    email: '',
    phone: '',
    product: presetProduct || 'Ghana Gold Med-1 (High-THC)',
    volume: '25 kg – 100 kg (Pilot Batch)',
    licenseStatus: 'Licensed Pharmaceutical Importer / Distributor',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'api' | 'email' | null>(null);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const dialogRef = useDialog(isOpen, onClose);

  if (!isOpen) return null;

  const buildMailto = () => {
    const subject = `Supply Partnership Inquiry — ${formData.companyName || 'New Inquiry'}`;
    const body = [
      'New supply partnership inquiry via mjadomlimited.com',
      '',
      `Company / Facility: ${formData.companyName}`,
      `Country of Destination: ${formData.country}`,
      `Contact Person: ${formData.contactPerson}`,
      `Corporate Email: ${formData.email}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Product Formulation: ${formData.product}`,
      `Volume Requirement: ${formData.volume}`,
      `License Status: ${formData.licenseStatus}`,
      '',
      `Medical Specifications & Delivery Timeline:`,
      formData.message || 'Not provided',
      '',
      'Consent to data processing: Yes',
      `Submitted: ${new Date().toLocaleString()}`,
    ].join('\n');

    return `mailto:${INQUIRY_RECIPIENTS}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim() !== '') {
      setDeliveryMode('api');
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);

    const payload = {
      ...formData,
      consentToProcessing: consent,
      submittedAt: new Date().toISOString(),
      source: 'mjadomlimited.com — supply partnership inquiry',
      _subject: `Supply Partnership Inquiry — ${formData.companyName || 'New Inquiry'}`,
      _replyto: formData.email,
      _cc: 'jamal.mustapha@mjadomlimited.com,thomas.baafi@mjadomlimited.com,afua.sarpong@mjadomlimited.com',
      _template: 'table',
      _captcha: 'false',
    };

    let delivered = false;
    if (INQUIRY_ENDPOINT) {
      try {
        const res = await fetch(INQUIRY_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        delivered = res.ok;
        try {
          const data = await res.json();
          if (data && (data.success === false || data.success === 'false')) {
            delivered = false;
          }
        } catch {
          // Non-JSON response: rely on HTTP status.
        }
      } catch {
        delivered = false;
      }
    }

    if (delivered) {
      setDeliveryMode('api');
    } else {
      window.location.href = buildMailto();
      setDeliveryMode('email');
    }

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setDeliveryMode(null);
    setConsent(false);
    setHoneypot('');
    setFormData({
      companyName: '',
      country: 'Ghana',
      contactPerson: '',
      email: '',
      phone: '',
      product: presetProduct || 'Ghana Gold Med-1 (High-THC)',
      volume: '25 kg – 100 kg (Pilot Batch)',
      licenseStatus: 'Licensed Pharmaceutical Importer / Distributor',
      message: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-in fade-in duration-200">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        tabIndex={-1}
        className="bg-white rounded-3xl max-w-xl w-full max-h-[94vh] overflow-y-auto p-4 sm:p-7 shadow-2xl relative border border-black/10 focus:outline-hidden"
      >
        <button
          onClick={handleReset}
          aria-label="Close dialog"
          className="cursor-pointer absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full hover:bg-black/5 text-[var(--text-main)] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 id="inquiry-title" className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">Supply Partnership Inquiry Received</h3>
            {deliveryMode === 'email' ? (
              <>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{formData.contactPerson}</strong> from <strong>{formData.companyName}</strong>.
                  Your pre-filled email draft has opened in your mail application. Please review and
                  send it to complete your inquiry.
                </p>
                <a
                  href={buildMailto()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[var(--primary-dark)] border border-[var(--primary-dark)]/20 hover:border-[var(--primary)] hover:bg-cream transition-all"
                >
                  <Mail className="w-4 h-4 text-[var(--primary)]" />
                  <span>Open email manually</span>
                </a>
              </>
            ) : (
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{formData.contactPerson}</strong> from <strong>{formData.companyName}</strong>.
                Mjadom Limited’s regulatory and export compliance team will review your credentials and dispatch
                the technical specification dossier within 24 hours.
              </p>
            )}
            <div className="p-3 bg-cream rounded-xl text-xs font-mono text-[var(--primary-dark)]">
              Inquiry Dossier Reference: #MJ-GH-{Math.floor(100000 + Math.random() * 900000)}
            </div>
            <div className="pt-2">
              <button
                onClick={handleReset}
                className="cursor-pointer w-full sm:w-auto px-6 py-2.5 rounded-full bg-[var(--primary-dark)] text-white text-xs font-semibold hover:bg-[var(--primary)] transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 pr-1 sm:pr-0">
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="inq-website">Website</label>
              <input
                id="inq-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[var(--primary)]">
                <ShieldCheck className="w-4 h-4" />
                <span>Institutional &amp; Regulated Off-Take</span>
              </div>
              <h3 id="inquiry-title" className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                Supply Partnership with Mjadom Limited
              </h3>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)]">
                Direct procurement inquiries for pharmaceutical-grade cannabis flower, extracts, and Ghana licensing advisory.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label htmlFor="inq-company" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Company / Facility Name</label>
                <input
                  id="inq-company"
                  name="companyName"
                  type="text"
                  required
                  autoComplete="organization"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="e.g. PharmaMed AG / Accra Clinic"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label htmlFor="inq-country" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Country of Destination</label>
                <select
                  id="inq-country"
                  name="country"
                  autoComplete="country-name"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)] bg-white"
                >
                  <option>Ghana (Domestic Healthcare / Clinical)</option>
                  <option>Germany (BfArM Regulated Importer)</option>
                  <option>United Kingdom (Home Office Licensed)</option>
                  <option>Canada (Health Canada Licensed)</option>
                  <option>Australia (TGA SAS / GMP)</option>
                  <option>Poland / Czech Republic</option>
                  <option>Other Regulated Jurisdiction</option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-contact" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Contact Person &amp; Title</label>
                <input
                  id="inq-contact"
                  name="contactPerson"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  placeholder="e.g. Dr. Kwame Mensah"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label htmlFor="inq-email" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Corporate Email</label>
                <input
                  id="inq-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="procurement@pharmamed.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="inq-phone" className="block text-xs font-semibold text-[var(--text-main)] mb-1">
                  Phone / WhatsApp <span className="font-normal text-[var(--text-muted)]">(optional)</span>
                </label>
                <input
                  id="inq-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+233 (0) 24 000 0000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="inq-product" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Product Formulation</label>
                <select
                  id="inq-product"
                  name="product"
                  value={formData.product}
                  onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)] bg-white"
                >
                  <option>Ghana Gold Med-1 (High-THC Flower)</option>
                  <option>Mjadom Harmony 10:10 (Balanced Flower)</option>
                  <option>AfriPure CBD Therapeutic (High-CBD Flower)</option>
                  <option>Supercritical CO2 Botanical Extract API</option>
                  <option>Ghana NACOC Regulatory &amp; Licensing Structuring</option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-volume" className="block text-xs font-semibold text-[var(--text-main)] mb-1">Volume Requirement</label>
                <select
                  id="inq-volume"
                  name="volume"
                  value={formData.volume}
                  onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)] bg-white"
                >
                  <option>25 kg – 100 kg (Pilot Batch)</option>
                  <option>100 kg – 500 kg (Commercial Quarterly)</option>
                  <option>500 kg – 2,000 kg (Annual Supply Agreement)</option>
                  <option>2,000+ kg (Strategic Multi-Year Off-Take)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="inq-message" className="block text-xs font-semibold text-[var(--text-main)] mb-1">
                Specific Medical Specifications &amp; Delivery Timeline
              </label>
              <textarea
                id="inq-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Mention required monograph targets, import licensing timeline, or specific cannabinoid/terpene needs..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[var(--text-main)] focus:outline-hidden focus:border-[var(--primary)]"
              />
            </div>

            <label htmlFor="inq-consent" className="flex items-start gap-2.5 text-[11px] text-[var(--text-muted)] leading-relaxed cursor-pointer">
              <input
                id="inq-consent"
                name="consent"
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--primary)]"
              />
              <span>
                I consent to Mjadom Limited processing these details to respond to my inquiry in line with Ghana&apos;s data protection requirements. Read our{' '}
                <a
                  href="/privacy-policy.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 text-[var(--primary)] hover:text-[var(--primary-dark)]"
                >
                  Privacy Policy
                </a>.
              </span>
            </label>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer w-full py-3 px-6 rounded-xl text-xs sm:text-sm font-semibold text-white agro-gradient-btn flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Transmitting Regulatory Dossier...' : 'Submit Supply Partnership Inquiry'}</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-1 text-center text-[10px] sm:text-[11px] text-[var(--text-muted)]">
              <span>Mjadom Limited complies strictly with Ghana NACOC Act 1019 &amp; Single Convention protocols.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
