// Single source of truth for business facts. Change them here, not in pages.
export const site = {
  name: 'Alternative HVAC Solutions',
  legalName: 'Alternative HVAC Solutions, Inc.',
  url: 'https://alternativehvacs.com',
  phone: '(650) 322-4328',
  phoneHref: 'tel:+16503224328',
  phoneE164: '+1-650-322-4328',
  license: 'CA Lic. #967878',
  tenure: 'Over 40 years',
  tenureLine: 'Over 40 years of HVAC excellence on the Peninsula',
  gtmId: 'GTM-W3DD5D3',
  adsConversion: 'AW-17990276985/wbG9CPSIsaccEPmut4JD',
  offices: [
    {
      id: 'san-carlos',
      label: 'San Carlos (HQ)',
      street: '1667 Industrial Road, Suite A',
      city: 'San Carlos',
      region: 'CA',
      zip: '94070',
      phone: '+1-650-322-4328',
    },
    {
      id: 'half-moon-bay',
      label: 'Half Moon Bay',
      street: '320 Grove St',
      city: 'Half Moon Bay',
      region: 'CA',
      zip: '94019',
      phone: '+1-650-729-9838',
    },
  ],
  brands: ['Mitsubishi Electric', 'Trane', 'Carrier', 'Bryant', 'Daikin'],
};

// built: true once the city page exists in src/pages/service-areas/.
export const cities = [
  { name: 'San Carlos', slug: 'san-carlos', badge: 'HQ', built: false },
  { name: 'San Mateo', slug: 'san-mateo', built: false },
  { name: 'Redwood City', slug: 'redwood-city', built: false },
  { name: 'Palo Alto', slug: 'palo-alto', built: false },
  { name: 'Menlo Park', slug: 'menlo-park', built: false },
  { name: 'Burlingame', slug: 'burlingame', built: false },
  { name: 'Belmont', slug: 'belmont', built: false },
  { name: 'Atherton', slug: 'atherton', built: false },
  { name: 'Foster City', slug: 'foster-city', built: false },
  { name: 'Los Altos', slug: 'los-altos', built: false },
  { name: 'Portola Valley', slug: 'portola-valley', built: false },
  { name: 'Half Moon Bay', slug: 'half-moon-bay', badge: 'Office', built: false },
];

export const corridor = [
  'Burlingame', 'San Mateo', 'Foster City', 'Belmont', 'San Carlos — HQ',
  'Redwood City', 'Atherton', 'Menlo Park', 'Palo Alto', 'Los Altos',
];

export const nav = [
  { label: 'Mitsubishi', href: '/mitsubishi/' },
  { label: 'Heat Pumps', href: '/heat-pump/' },
  { label: 'Cooling', href: '/air-conditioning/' },
  { label: 'Heating', href: '/heating/' },
  { label: 'Air Quality', href: '/indoor-air-quality/' },
  { label: 'Service', href: '/service/' },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'About', href: '/about/' },
];
