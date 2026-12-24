/**
 * Answer-first FAQs — verified against site data and live site behaviour.
 *
 * Every answer is rendered as visible HTML (native <details>) and mirrored in
 * FAQPage JSON-LD on the same page. No answer claims storage, instant email
 * acknowledgement, card charging, verified reviews or unconfirmed locations.
 */

import { SITE } from './site';
import { formatNaira } from '@/lib/money';
import type { Property } from './types';

export interface FaqItem {
  question: string;
  answer: string;
}

/** Brand questions — homepage and About page. */
export const BRAND_FAQS: FaqItem[] = [
  {
    question: 'What is Heavenward Place?',
    answer:
      'Heavenward Place is a Lagos, Nigeria hospitality and accommodation brand offering luxury shortlet apartments, serviced apartments and corporate housing. It also introduces selected business and investment opportunities. This is the official Heavenward Place website.',
  },
  {
    question: 'What types of accommodation does Heavenward Place offer?',
    answer:
      'Heavenward Place publishes studios, executive suites, serviced apartments, corporate apartments, a penthouse and a garden villa in Lagos. Residences range from a studio for solo business travellers to a four-bedroom villa, with published nightly rates in NGN and options for short and extended stays.',
  },
  {
    question: 'Where does Heavenward Place operate?',
    answer:
      'The published residences are in Victoria Island, Ikoyi, Lekki Phase 1, Ikeja GRA, Ikeja and Italoh, all in Lagos, Nigeria. Exact residence addresses are shared with confirmed guests only. The public business address is 32B, Alawode Street, off kilo bustop surulere. Lagos.',
  },
  {
    question: 'Who is Heavenward Place accommodation designed for?',
    answer:
      'Corporate clients, business travellers, relocating teams, consultants, auditors, expatriates and individuals seeking serviced shortlet or extended-stay accommodation in Lagos.',
  },
  {
    question: 'How do I book an apartment with Heavenward Place?',
    answer:
      `Browse the residences on /stay, choose your dates and guest count, and send your request by email or WhatsApp from the booking page. ${SITE.name} checks availability, sends a final quote and confirms the booking before anything is reserved. Nothing is reserved until the team confirms.`,
  },
  {
    question: 'How can I contact Heavenward Place?',
    answer:
      `Call or WhatsApp ${SITE.contact.phone}, email ${SITE.contact.email}, or use the enquiry form on /contact. Reservations and concierge hours: ${SITE.contact.hours}`,
  },
];

/** Accommodation and booking questions — /stay. */
export function accommodationFaqs(priceBounds: { min: number; max: number }, areaList: string[]): FaqItem[] {
  return [
    {
      question: 'Where can I find luxury shortlet apartments in Lagos?',
      answer: `Heavenward Place publishes serviced shortlets, executive suites, corporate apartments, a penthouse and a garden villa in ${areaList.join(', ')}, Lagos. Each residence page lists its accommodation type, bedrooms, bathrooms, guest capacity, amenities and published nightly rate in NGN.`,
    },
    {
      question: 'How much does a shortlet apartment in Lagos cost on Heavenward Place?',
      answer: `Published nightly rates across the current residences range from ${formatNaira(priceBounds.min)} to ${formatNaira(priceBounds.max)} per night in NGN. Weekly discounts, cleaning fees and a 5% service charge are shown in the price breakdown before you send an enquiry; the final total is confirmed by the team.`,
    },
    {
      question: 'What is the difference between a shortlet and a serviced apartment?',
      answer:
        'A shortlet is a furnished apartment rented for a short stay, typically with a kitchen and living space rather than a hotel room. A serviced apartment adds regular housekeeping, linen changes and operational support. Heavenward Place residences are furnished, serviced and available for both short and extended stays, with daily housekeeping and 24/7 maintenance listed on each property page.',
    },
    {
      question: 'What is included in a stay of 7 nights or more?',
      answer:
        'On stays of 7 nights or more, airport or preferred-location pickup and 3 private-chef meals per week are complimentary, with a maximum of 1 complimentary meal per day. Weekly servicing and linen change are also included. Shorter stays can add these services at the published rates.',
    },
    {
      question: 'How do I enquire about a Heavenward Place residence?',
      answer:
        'Open a residence on /stay, select your dates and guest count, then send the prepared request by email or WhatsApp. A representative checks availability, sends a final quote and confirms the stay. This website collects no payment card details and nothing is reserved until confirmation.',
    },
    {
      question: 'What should I check before booking a shortlet in Lagos?',
      answer:
        'Check the published nightly rate and weekly discount, the minimum and maximum stay, guest capacity, power and broadband provision, housekeeping rhythm, cancellation terms and whether airport pickup is included. Each Heavenward Place residence page sets out these details before you enquire.',
    },
  ];
}

/** Dynamic FAQ for an individual residence page. */
export function propertyFaqs(property: Property): FaqItem[] {
  const size = property.bedrooms === 0 ? 'studio' : `${property.bedrooms}-bedroom`;
  return [
    {
      question: `What type of accommodation is ${property.name}?`,
      answer: `${property.name} is a ${size} ${property.type.toLowerCase()} in ${property.area}, ${property.city}, with ${property.bathrooms} bathroom${property.bathrooms === 1 ? '' : 's'}, ${property.sizeSqM} m² of space and accommodation for up to ${property.maxGuests} guests.`,
    },
    {
      question: `Where is ${property.name} located?`,
      answer: `${property.publicLocationDetail} The exact address is shared with confirmed guests only, ahead of arrival.`,
    },
    {
      question: `What is included when I stay ${property.minStayNights > 1 ? `at least ${property.minStayNights} nights at` : 'at'} ${property.name}?`,
      answer: `${property.complimentary.join('; ')}. ${property.services.join(', ')} are available. See the amenities and services sections above for the full list.`,
    },
    {
      question: `How do I enquire about ${property.name}?`,
      answer: `Choose your dates on this page and send the prepared enquiry by email or WhatsApp, or contact ${SITE.name} on ${SITE.contact.phone}. Availability and the final total are confirmed by the team before anything is reserved.`,
    },
  ];
}

/** Contact, booking and cancellation questions — /contact. */
export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How do I make a booking enquiry?',
    answer:
      'Use the enquiry form on /contact or open a residence on /stay, choose your dates and send the prepared request by email or WhatsApp. The message is composed on your device and sent from your own email or messaging app; this website does not store what you type. A representative confirms availability and the final quote before anything is reserved.',
  },
  {
    question: 'How quickly will I hear back?',
    answer:
      'A representative aims to respond within one business day. For urgent accommodation enquiries, WhatsApp is the fastest route to the team.',
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'Free cancellation up to 7 days before check-in. Between 7 and 3 days before check-in, 50% of the booking value is refundable. Less than 3 days before check-in, the booking is non-refundable. Full terms are set out in the Booking & Cancellation Policy.',
  },
  {
    question: 'What do long-stay benefits include?',
    answer:
      'On any stay of 7 nights or more, airport or preferred-location pickup is complimentary, along with 3 private-chef meals per week with a maximum of 1 meal per day. Anything beyond that allowance is a paid service at the published rate.',
  },
  {
    question: 'Do you manage or hold investment funds?',
    answer:
      'No. Heavenward Place does not take custody of, hold, pool or manage customer investment funds through this website. The website introduces selected opportunities and facilitates discussion. No returns are guaranteed.',
  },
  {
    question: 'Can I download investment documents from this website?',
    answer:
      'No. Detailed opportunity documentation is shared through a controlled follow-up process, and is never published as a public download.',
  },
];
