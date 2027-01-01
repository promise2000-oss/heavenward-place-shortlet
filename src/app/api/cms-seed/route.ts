import { NextResponse } from 'next/server';
import { properties } from '@/data/properties';
import { insightPosts, insightCategories } from '@/data/insights';
import { opportunityCategories, opportunities, opportunityDisclaimer } from '@/data/opportunities';
import { businessOpportunities } from '@/data/business-opportunities';
import { legalPages } from '@/data/legal';
import { BRAND_FAQS, CONTACT_FAQS, accommodationFaqs, propertyFaqs } from '@/data/faqs';
import { CONCIERGE_SERVICES } from '@/data/types';
import { SITE, NAV, BRAND, BUSINESS_SERVICES, WHY_POINTS, TRUST_POINTS, PROCESS_HOSPITALITY, PROCESS_OPPORTUNITY } from '@/data/site';
import { ABOUT_PHILOSOPHY, ABOUT_AUDIENCES, ABOUT_HOSPITALITY_SERVICES, ABOUT_TRUST_PRINCIPLES, CONCIERGE_BENEFITS } from '@/data/about';
import { AVAILABILITY_BLOCKS } from '@/data/blocks';

export const dynamic = 'force-static';

/**
 * Public, read-only export of the current site's editable seed content.
 * It contains only content already rendered publicly; no enquiries, guest
 * records, credentials, internal notes or private booking data are exposed.
 */
export async function GET() {
  const publicProperties = properties.filter((property) => property.isActive);
  const publicInsights = insightPosts.filter((post) => post.status === 'PUBLISHED');
  const publicOpportunities = opportunities.filter((item) => item.status === 'PUBLISHED');
  const publicBusinessOpportunities = businessOpportunities.filter((item) => item.status === 'PUBLISHED');
  const publicCategories = opportunityCategories.filter((item) => item.isActive);
  const publicAvailability = AVAILABILITY_BLOCKS.map(({ id, propertyId, startDate, endDate, reason, source }) => ({ id, propertyId, startDate, endDate, reason, source, note: null, bookingId: null }));
  return NextResponse.json({
    site: { name: SITE.name, tagline: SITE.tagline, description: SITE.description, homepageTitle: SITE.homepageTitle, logoUrl: '/brand/heavenward-primary.svg', faviconUrl: '/brand/house-mark.svg', contact: SITE.contact, social: SITE.social.map((item) => ({ ...item, visible: true })) },
    navigation: NAV.map((item) => ({ label: item.label, href: item.href, visible: true })),
    footer: { tagline: SITE.tagline, description: SITE.description, copyright: '© {year} Heavenward Place. All rights reserved.', backgroundColor: BRAND.black, backgroundImage: '', links: [...NAV.filter((item) => item.href !== '/opportunities'), { label: 'Business & Investment Opportunities', href: '/opportunities', visible: true }].map((item) => ({ label: item.label, href: item.href, visible: true })) },
    collections: {
      properties: publicProperties,
      insights: publicInsights,
      insightCategories,
      opportunityCategories: publicCategories,
      opportunities: publicOpportunities,
      opportunityDisclaimer: [opportunityDisclaimer],
      bookingCopy: [{ id: "booking-flow", completionEyebrow: "— Booking request", completionHeading: "One last step, and it is a real one.", completionIntro: "Your request for", completionOutro: "is ready. Send it through whichever channel suits you and a member of the team will come back with confirmed availability and a final total.", nextStepsHeading: "WHAT HAPPENS NEXT", nextSteps: ["We check the dates against our live schedule and confirm your residence.", "You receive a final quote and an invoice. Nothing is charged yet.", "We verify your identity over a secure channel, then send access details.", "Your address, access instructions and concierge contact are shared before you land."], datesHeading: "When would you like to stay?", datesIntro: "Pick your dates and we will price the stay immediately. Nothing is reserved until we confirm with you.", guestsHeading: "Who is staying?", guestsIntro: "Just enough for us to prepare and to reach you about this stay.", noDocumentsHeading: "No documents needed here", noDocumentsBody: "We do not ask for a passport or ID number on this site — there is nowhere encrypted to store one. We verify your identity properly when we confirm the booking, over a secure channel and directly with you.", summaryHeading: "YOUR STAY", indicativeRateHeading: "INDICATIVE RATE", indicativeTotalLabel: "Indicative total", continueLabel: "CONTINUE", invalidDatesLabel: "SELECT VALID DATES TO CONTINUE", unavailableDatesMessage: "Those dates are not available", maxGuestsMessage: "This residence takes up to {maxGuests} guests", nightsUnitSingular: "night", nightsUnitPlural: "nights", guestUnitSingular: "guest", guestUnitPlural: "guests", stepDates: "Dates", stepGuests: "Your details", stepReview: "Review", residenceLabel: "YOUR RESIDENCE", viewResidenceLabel: "View residence", progressLabel: "Booking progress", checkInLabel: "CHECK-IN", checkOutLabel: "CHECK-OUT", guestsLabel: "GUESTS", guestSingular: "guest", guestPlural: "guests", minStayMessage: "This residence has a {nights}-night minimum stay.", unavailableHeading: "Those dates will not work", addServicesHeading: "ADD SERVICES TO YOUR STAY", perMealLabel: "PER MEAL", perNightLabel: "PER NIGHT", perStayLabel: "PER STAY", removeOneLabel: "Remove one {name}", addOneLabel: "Add one {name}", fullNameLabel: "Full name", emailLabel: "Email", phoneLabel: "Phone", nationalityLabel: "Nationality", arrivalTimeLabel: "Arrival time (optional)", arrivalTimePlaceholder: "e.g. 18:30", flightNumberLabel: "Flight number (optional)", flightNumberPlaceholder: "e.g. AIB 1452", notesLabel: "Anything we should know? (optional)", notesPlaceholder: "Dietary requirements, accessibility needs, a colleague joining you, an early arrival…", validationName: "Please tell us your name", validationEmail: "Please enter a valid email address", validationPhone: "Please enter a contact number", backLabel: "BACK", reviewRequestLabel: "REVIEW REQUEST", weeklyDiscountLabel: "Weekly rate discount", servicesLabel: "Services", cleaningSetupLabel: "Cleaning & setup", serviceChargeLabel: "Service charge", complimentaryLabel: "COMPLIMENTARY", moreNightsMessage: "Stay {nights} more night(s) to unlock complimentary airport pickup and private-chef meals.", emptySummaryMessage: "Choose your dates and the full breakdown appears here, including any long-stay benefits.", totalDisclaimer: "This total is an indication. We re-confirm availability and send a final quote before anything is reserved or charged.", checkInOutLine: "Check-in from {checkIn} · out by {checkOut}", cancellationLine: "Free cancellation up to 7 days before check-in", backToResidenceLabel: "BACK TO THE RESIDENCE", exploreMoreLabel: "EXPLORE MORE" }],
      conciergeCopy: [{ id: "concierge-copy", eyebrow: "— Concierge", heading: "What can we arrange?", intro: "Tell us what you need. Our concierge team confirms every request personally — nothing is arranged, and nothing is charged, until we have replied.", longStayTitle: "Long-stay benefits", longStayBody: "On stays of 7 nights or more, airport pickup and 3 private-chef meals per week (maximum 1 per day) are complimentary. Anything beyond that allowance is charged at the published rate, and we will tell you before anything is charged.", servicesLegend: "SERVICE REQUESTED", mealPreferenceLegend: "MEAL PREFERENCE", mealBenefitNote: "On 7+ night stays, three meals per week are complimentary with a maximum of one per day. Additional meals are charged at the published rate.", preferredDateLabel: "Preferred date & time", preferredDatePlaceholder: "e.g. 28th, 6:30 PM", flightNumberLabel: "Flight number (for pickup)", flightNumberPlaceholder: "e.g. AIB 1452", flightNumberHint: "Only used to arrange pickup.", notesLabel: "Notes for our team", notesPlaceholder: "Number of passengers, dietary requirements, luggage, preferred meeting point…", submitLabel: "PREPARE MY REQUEST", disclaimer: "This prepares a message for you to send. It does not book anything on its own.", changeRequestLabel: "Change my request" }],
      contactCopy: [{ id: "contact-copy", formEyebrow: "— Send a message", formHeading: "How can we help?", formIntro: "Tell us what you need and a representative will respond within one business day.", categoryLegend: "ENQUIRY CATEGORY", categoryHospitality: "Hospitality", categoryHospitalityDescription: "Accommodation, availability, long stays, pickup or chef services.", categoryBusiness: "Business & Investment", categoryBusinessDescription: "Selected opportunities, group enquiries, consultations or next steps.", categoryGeneral: "General", categoryGeneralDescription: "Partnerships, corporate accounts, press or anything else.", fullNameLabel: "Full name", emailLabel: "Email", phoneLabel: "Phone / WhatsApp (optional)", phoneHint: "Include your country code if outside Nigeria.", subjectLabel: "Subject (optional)", messageLabel: "Message", messagePlaceholder: "Tell us what you need, where you need to be, and when.", validationName: "Please tell us your name", validationEmail: "Please enter a valid email address", validationMessage: "Please add a little more detail", validationSummary: "Please check the highlighted fields.", editMessageLabel: "Edit my message", submitLabel: "SEND MESSAGE", privacyNote: "Nothing you type is stored by this site. You choose where it is sent, and we use it only to reply.", detailsEyebrow: "— Reach us directly", phoneHeading: "PHONE", emailHeading: "EMAIL", whatsappHeading: "WHATSAPP", whatsappCta: "Click to chat", locationHeading: "LOCATION", addressPrivacyNote: "Exact residence addresses are shared with confirmed guests only.", responseTimeLabel: "Response time", responseTimeValue: "Within one business day", conciergeHoursLabel: "Concierge hours", conciergeHoursValue: "Mon – Sat, 8:00 AM – 8:00 PM WAT", guestSupportLabel: "Guests in residence", guestSupportValue: "Emergency line available 24/7", whatsappMessage: "Hello Heavenward Place, I would like to make an enquiry." }],
      businessOpportunities: publicBusinessOpportunities,
      legalPages,
      faqs: [
        ...BRAND_FAQS.map((item) => ({ ...item, group: 'brand' })),
        ...CONTACT_FAQS.map((item) => ({ ...item, group: 'contact' })),
        ...accommodationFaqs({ min: Math.min(...publicProperties.map((p) => p.baseNightlyPrice)), max: Math.max(...publicProperties.map((p) => p.baseNightlyPrice)) }, [...new Set(publicProperties.map((p) => p.area))]).map((item) => ({ ...item, group: 'stay' })),
        ...publicProperties.flatMap((property) => propertyFaqs(property).map((item) => ({ ...item, group: 'property', propertySlug: property.slug }))),
      ],
      conciergeServices: CONCIERGE_SERVICES,
      businessServices: BUSINESS_SERVICES,
      whyPoints: WHY_POINTS,
      trustPoints: TRUST_POINTS,
      processHospitality: PROCESS_HOSPITALITY,
      processOpportunity: PROCESS_OPPORTUNITY,
      aboutPhilosophy: ABOUT_PHILOSOPHY,
      audiences: ABOUT_AUDIENCES.map((description, index) => ({ id: `audience-${index + 1}`, description })),
      hospitalityServices: ABOUT_HOSPITALITY_SERVICES,
      trustPrinciples: ABOUT_TRUST_PRINCIPLES,
      conciergeBenefits: CONCIERGE_BENEFITS,
      availabilityBlocks: publicAvailability,
    },
  }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' },
  });
}
