/* ============================================
   VeraVita Clinic — Centralized Clinic & Team Data
   Edit practitioners or clinic info here once.
   ============================================ */

export const VERAVITA_CLINIC = {
  name: 'VeraVita Naturopathic Clinic',
  phoneDisplay: '(587) 585-2524',
  phoneHref: 'tel:+15875852524',
  email: 'vnc@veravitaclinic.com',
  addressShort: 'Unit 104 – 14505 Bannister Rd SE, Calgary',
  addressLine1: 'Unit 104 – 14505 Bannister Rd SE',
  addressLine2: 'Calgary, AB T2X 3J3',
  mapsUrl: 'https://www.google.com/maps/place/300,+14505+Bannister+Rd+SE+%23104,+Calgary,+AB+T2X+3J3/@50.9239402,-114.0734248,17z/',
  bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/',
  social: {
    facebook: 'https://www.facebook.com/veravitaclinic/',
    instagram: 'https://www.instagram.com/veravitaclinic/',
    tiktok: 'https://www.tiktok.com/@veravitaclinic'
  }
};

export const VERAVITA_PRACTITIONERS = [
  {
    name: 'Dr. Jill Nazar, ND',
    shortName: 'Dr. Jill Nazar',
    shortTitle: 'Naturopathic Doctor',
    aboutRole: 'Founder & Naturopathic Doctor',
    role: 'Founder & Naturopathic Doctor',
    url: '/dr-jill-nazar.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/locations/veravita-naturopathic-clinic/book#/staff_member/1',
    image: 'images/Practitioner%20Main%20page/Dr.%20Jill%20Nazar,%20ND.webp',
    alt: 'Dr. Jill Nazar, ND',
    aboutDesc: 'Specialises in naturopathic medicine, functional lab testing, IV nutrient therapy, and pediatric care.',
    pracDesc: "Former Pediatric Medical Doctor with over a decade of experience, now leading VeraVita's naturopathic programs with a whole-body, evidence-informed approach."
  },
  {
    name: 'Dr. Roksana Nor, ND, NP',
    shortName: 'Dr. Roksana Nor',
    shortTitle: 'ND, NP',
    aboutRole: 'Naturopathic Doctor & Nurse Practitioner',
    role: 'Naturopathic Doctor & Nurse Practitioner',
    url: '/dr-roksana-nor.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/#/staff_member/38/bio',
    image: 'images/Practitioner%20Main%20page/Dr.%20Roksana%20Nor%20ND%2C%20NP.webp',
    alt: 'Dr. Roksana Nor, ND, NP',
    aboutDesc: 'Specialises in Bioidentical HRT, IV Iron Transfusions, DUTCH hormone testing, and GLP-1 metabolic care.',
    pracDesc: 'Dual-credentialed Naturopathic Doctor and Nurse Practitioner bridging medical prescribing with root-cause hormone optimization, IV iron infusions, DUTCH testing, and GLP-1 metabolic care.'
  },
  {
    name: 'Dr. Viktoriia Taylor, DTCM',
    shortName: 'Dr. Viktoriia Taylor',
    shortTitle: 'DTCM',
    aboutRole: 'Registered Dr. of Acupuncture',
    role: 'Registered Dr. of Acupuncture',
    url: '/dr-viktoriia-taylor.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/locations/veravita-naturopathic-clinic/book#/staff_member/8',
    image: 'images/Practitioner%20Main%20page/Dr.%20Viktoriia%20Taylor,%20DTCM.webp',
    alt: 'Dr. Viktoriia Taylor, DTCM',
    aboutDesc: 'Former Western Medical Doctor with 10+ years of experience in Traditional Chinese Medicine.',
    pracDesc: 'Former Western Medical Doctor in Ukraine with 10+ years of knowledge, now practising the full spectrum of Traditional Chinese Medicine and acupuncture at VeraVita.'
  },
  {
    name: 'Dr. Joseph Wei',
    shortName: 'Dr. Joseph Wei',
    shortTitle: 'Acupuncturist',
    aboutRole: 'Registered Acupuncturist',
    role: 'Registered Acupuncturist',
    url: '/joseph-wei.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/#/staff_member/24',
    image: 'images/Practitioner%20Main%20page/Joseph%20Wei.webp',
    alt: 'Dr. Joseph Wei',
    aboutDesc: 'Over 20 years of clinical experience blending TCM and modern diagnostics for pain and holistic health.',
    pracDesc: 'Over 20 years of clinical experience blending Traditional Chinese Medicine and modern diagnostics for comprehensive pain management and holistic wellness.'
  },
  {
    name: 'Jianing Chen',
    shortName: 'Jianing Chen',
    shortTitle: 'R.Ac, TCMP, RMT',
    aboutRole: 'R.Ac, TCMP, RMT',
    role: 'R.Ac, TCMP, RMT',
    url: '/jianing-chen.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/#/staff_member/29',
    image: 'images/Practitioner%20Main%20page/Jianing%20Chen.webp',
    alt: 'Jianing Chen',
    aboutDesc: 'Experienced practitioner blending therapeutic massage and Traditional Chinese Medicine for integrative healing and pain relief.',
    pracDesc: "With nearly 20 years of holistic healing experience, Jianing specializes in women's health, breast lymphatic drainage, pediatric wellness, and complex pain management through an integration of Acupuncture, TCM, and Massage Therapy."
  },
  {
    name: 'Miranda Wolfe, RMT',
    shortName: 'Miranda Wolfe',
    shortTitle: 'RMT',
    aboutRole: 'Registered Massage Therapist',
    role: 'Registered Massage Therapist',
    url: '/miranda-wolfe.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/#/staff_member/37',
    image: 'images/Practitioner%20Main%20page/MIRANDA%20WOLFE.webp',
    alt: 'Miranda Wolfe, RMT',
    aboutDesc: '2,200-hour RMT specializing in myofascial release, TMJ massage, manual lymphatic drainage, and therapeutic recovery.',
    pracDesc: 'A 2,200-hour Vicars School graduate, former competitive athlete, and educator specializing in myofascial release, TMJ massage, manual lymphatic drainage, cupping, hot stone, and prenatal/postnatal care.'
  },
  {
    name: 'Amy Lutz, MOMSc',
    shortName: 'Amy Lutz',
    shortTitle: 'MOMSc',
    aboutRole: 'Manual Osteopathic Therapist',
    role: 'Manual Osteopathic Therapist',
    url: '/amy-lutz.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/locations/veravita-naturopathic-clinic/book#/staff_member/15',
    image: 'images/Practitioner%20Main%20page/Amy%20lutz%20Main%20page.webp',
    alt: 'Amy Lutz, MOMSc',
    aboutDesc: 'Gentle, hands-on osteopathic care rooted in classical principles to restore balance and support natural healing.',
    pracDesc: "With 12 years of nursing experience and 4,200 hours of osteopathic training, Amy offers gentle, hands-on care to restore balance, improve mobility, and support the body's natural healing."
  },
  {
    name: 'Larissa Harper, MOT, BSc (Kin)',
    shortName: 'Larissa Harper',
    shortTitle: 'MOT, BSc (Kin)',
    aboutRole: 'Manual Osteopathic Therapist',
    role: 'Manual Osteopathic Therapist',
    url: '/larissa-harper.html',
    bookingUrl: 'https://veravitanaturopathicclinic.janeapp.com/locations/veravita-naturopathic-clinic/book#/staff_member/36',
    image: 'images/Practitioner%20Main%20page/Larissa%20Harper.webp',
    alt: 'Larissa Harper, MOT, BSc (Kin)',
    aboutDesc: 'Kinesiology-informed, client-centred manual osteopathy focused on uncovering root causes of pain and dysfunction.',
    pracDesc: 'With a background in Kinesiology and a compassionate, client-centered approach, Larissa looks beyond surface symptoms to address the root factors contributing to pain and dysfunction.'
  }
];