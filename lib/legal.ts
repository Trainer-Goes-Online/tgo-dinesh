/**
 * Every business fact the footer, the policy pages, the checkout sheet and the
 * booking fallback need, in one place.
 *
 * ⚠️ EVERY `[TODO]` IS A LAUNCH BLOCKER AND RENDERS ON THE PAGE. None may be
 * invented. Razorpay's merchant review looks for the entity, address, phone
 * and email ON THE SITE, not inside one policy page.
 */
export const LEGAL = {
  /* ⚠️ The registered name on the Razorpay account. It is also the payment
     sheet's `name`, which is what appears on the buyer's card statement. */
  entity: 'i Like Fitness',
  legalName: 'Dinesh Vernekar',
  tradeName: 'i Like Fitness',
  /** As it should read in a sentence, lower case: 'a sole proprietorship',
   *  'a private limited company'. Empty means the terms page names no structure. */
  structure: '',
  address: '4th floor Tammanna arcade, B R Ambedkar Road, Ayodhya nagar- Belagavi-590011',
  /** As it should be read, e.g. '98XXX XXXXX'. */
  phone: '+91 99869 92966',
  /** Digits with the country code, e.g. '+9198XXXXXXXX'. Empty disables tel: and wa.me links. */
  phoneHref: '+919986992966',
  /** Refund and data requests land here. Empty disables mailto: links. */
  email: 'dvernnekar@gmail.com',
  /** The state or district court seat. Read as "the courts in …". */
  jurisdiction: 'Karnataka',
  /** The date the policies are published under. */
  effectiveDate: '1 December 2026',
  brand: 'Dinesh Vernekar',
} as const;

export const EMAIL_LABEL = LEGAL.email || '[TODO: support email]';
export const PHONE_DIGITS = LEGAL.phoneHref.replace(/\D/g, '');
export const STRUCTURE_KNOWN = LEGAL.structure.trim().length > 0;
/** Empty when the trading name is the registered name, so no "X trading as X". */
export const TRADING_AS: string = (LEGAL.tradeName as string) !== LEGAL.entity ? LEGAL.tradeName : '';

/* House standard disclaimer (funnel-commerce.md §3): the client supplied none. */
export const LEGAL_DISCLAIMER =
  'All content, consultations and resources on this website are for educational, guidance and general wellbeing purposes only. They are not a substitute for professional medical advice, and do not diagnose, treat or cure any condition. Diabetes Mukkt Bharat’s programmes are nutrition coaching and do not replace care from your doctor or diabetologist. Consult a qualified medical professional before acting on any information here, and never stop or change any prescribed medication, including insulin or other diabetes medication, without your treating doctor’s approval. Individual results vary, and no specific result is promised or guaranteed. Testimonials reflect individual experiences and do not guarantee similar results. This website is not affiliated with or endorsed by Meta. FACEBOOK and INSTAGRAM are trademarks of Meta Platforms, Inc.';
