export const MAISON_CONTACT = {
  phoneDisplay: '+31 970 1025 7455',
  phoneRaw: '+3197010257455',
  phoneTelLink: 'tel:+3197010257455',
  whatsAppNumber: '3197010257455',
  whatsAppDisplay: '+31 970 1025 7455',
  whatsAppLink: 'https://wa.me/3197010257455',
  email: 'sales@aureliaandcrown.com',
  emailMailto: 'mailto:sales@aureliaandcrown.com',
  address: {
    street: 'Marktstraat 53',
    postalCode: '5401 GG',
    city: 'Uden',
    region: 'North Brabant',
    country: 'Netherlands',
    full: 'Marktstraat 53, 5401 GG Uden, North Brabant, Netherlands',
  },
  hours: 'Monday – Saturday: 09:30 – 19:30 CET',
  salons: [
    {
      city: 'Uden (Headquarters)',
      country: 'Netherlands',
      address: 'Marktstraat 53, 5401 GG Uden, North Brabant',
      phone: '+31 970 1025 7455',
      note: 'Maison Headquarters & Client Advisory Desk',
      hours: 'Mon – Fri, 09:00 – 18:00 CET',
    },
    {
      city: 'Paris',
      country: 'France',
      address: 'Place Vendôme, 75001 Paris',
      phone: '+31 970 1025 7455',
      note: 'By private appointment only',
      hours: 'Mon – Sat, 10:00 – 19:00 CET',
    },
    {
      city: 'Geneva',
      country: 'Switzerland',
      address: 'Rue du Rhône, 1204 Genève',
      phone: '+31 970 1025 7455',
      note: 'Horology Vault & Atelier',
      hours: 'Mon – Fri, 09:30 – 18:30 CET',
    },
    {
      city: 'London',
      country: 'United Kingdom',
      address: 'Old Bond Street, Mayfair, London W1S',
      phone: '+31 970 1025 7455',
      note: 'By private appointment only',
      hours: 'Mon – Sat, 10:00 – 18:30 GMT',
    },
    {
      city: 'Munich',
      country: 'Germany',
      address: 'Maximilianstraße, 80539 München',
      phone: '+31 970 1025 7455',
      note: 'Central European Desk',
      hours: 'Mon – Fri, 10:00 – 19:00 CET',
    },
  ],
  getWhatsAppUrl: (customMessage?: string) => {
    const text = customMessage || 'Hello Aurelia & Crown, I would like to inquire about your private collection and client services.';
    return `https://wa.me/3197010257455?text=${encodeURIComponent(text)}`;
  }
};
