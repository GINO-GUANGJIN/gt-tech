/**
 * GT Tech company configuration.
 *
 * Contact details: replace the bracketed placeholders below with real values.
 * Any value still wrapped in [square brackets] (or left empty) is treated as
 * "not configured": it is shown as a placeholder and the related contact
 * buttons stay inactive until a real value is supplied.
 */
export const company = {
  name: 'GT Tech',
  fullName: 'Growth Through Technology',
  tagline: 'Building Your Digital Growth.',
  motto: ['Simple.', 'Professional.', 'Scalable.'],

  contact: {
    // e.g. 'hello@yourdomain.com'
    email: '[Email address]',
    // Display format, e.g. '+60 12-345 6789'
    phone: '[Phone number]',
    // International format, digits only, no '+' or spaces, e.g. '60123456789'
    whatsapp: '[WhatsApp number]',
    // e.g. 'Kuala Lumpur, Malaysia'
    location: '[Business location]',
  },

  // Pre-filled subject / message for contact links
  enquirySubject: 'Website Project Enquiry',
  enquiryMessage: "Hi GT Tech, I'd like to discuss a website project for my business.",
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'contact', label: 'Contact' },
];

export const isConfigured = (value) =>
  typeof value === 'string' && value.trim() !== '' && !/^\[.*\]$/.test(value.trim());

export const contactLinks = (() => {
  const { email, phone, whatsapp } = company.contact;
  const digits = (v) => v.replace(/[^\d+]/g, '');
  return {
    email: isConfigured(email)
      ? `mailto:${email}?subject=${encodeURIComponent(company.enquirySubject)}`
      : null,
    phone: isConfigured(phone) ? `tel:${digits(phone)}` : null,
    whatsapp: isConfigured(whatsapp)
      ? `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(company.enquiryMessage)}`
      : null,
  };
})();
