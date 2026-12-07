import { feeLabel } from '@/lib/site';

/**
 * What is being sold, read by the checkout, the booking page, the thank-you and
 * the policy pages. Every string is from funnel-copy/01-landing.md or
 * funnel-copy/03-checkout.md.
 */
export const OFFER_PENDING = false;

/** The checkout line item and the payment sheet (03-checkout.md). */
export const START_TITLE = 'Your Personalised Diabetes & Fat Loss Plan';

export const START_WITH = 'With Dinesh Vernekar';

/* ⚠️ Not in the copy. Empty hides it on the thank-you. */
export const START_DURATION = '';

/** "WHAT IS INCLUDED", 03-checkout.md, verbatim. */
export const START_COVERS: string[] = [
  'A review of your diabetes history, blood sugar levels, current medications & weight concerns.',
  'An understanding of which areas of your nutrition & metabolic health may need attention.',
  'How the personalised 90-day nutrition programme could fit your health needs.',
  'Clarity on the coaching process, expected commitment & next steps before deciding to enrol.',
];

/** "WHAT THIS ₹91 COVERS", 03-checkout.md, verbatim. */
export const START_SCOPE = `The ${feeLabel} books your consultation with Dinesh. Whether to enrol in the 90-Day Diabetes & Weight Management Programme is decided after your consultation. If Dinesh chooses not to accept you into his coaching programme, your ${feeLabel} booking fee will be refunded in full.`;

/* Neutral labels for Razorpay's sheet, the GA4 item and Pabbly. They never reach
   Meta, and are kept apart from START_TITLE so a condition word cannot leak into
   a tracked payload when that is edited. */
export const PRODUCT_LABEL = 'Consultation Booking';
export const GA4_ITEM_ID = 'dinesh-start';

/* ── Verbatim from funnel-copy/01-landing.md ─────────────────────────────── */

export const PROGRAMME_TITLE = '90-Day Diabetes & Weight Management Programme';

export const PROGRAMME_COMPONENTS = [
  'COMPLETE HEALTH & MEDICAL HISTORY ASSESSMENT',
  'DETAILED BLOOD WORK & REPORT ANALYSIS',
  'PERSONALISED NUTRITION & WEIGHT-LOSS PLAN',
  'DAILY MEAL MONITORING & NUTRITION GUIDANCE',
  '30-DAY BLOOD SUGAR ASSESSMENTS & PLAN ADJUSTMENTS',
  'DIRECT ACCOUNTABILITY & ONGOING SUPPORT',
] as const;

export const GUARANTEE_NAME = '100% Money-Back Guarantee';

export const GUARANTEE_TERMS =
  'Improve Your Agreed Health Markers In 90 Days. Or Get Your Money Back.';

/** FAQ 7, verbatim. The guarantee's own conditions. */
export const FAQ_GOALS = {
  q: "What if I don't achieve my agreed goals within 90 days?",
  a: [
    'Dinesh offers a 100% Money-Back Guarantee based on the measurable health markers agreed upon when you join.',
    "If you've consistently followed your personalised nutrition plan, shared your daily meal pictures and completed the required blood tests but haven't achieved the agreed improvements, you'll be eligible for a refund under the programme's money-back policy.",
    'The guarantee is based on personalised health markers, not complete diabetes remission or discontinuation of medications.',
  ],
};

/** FAQ 6, verbatim. Who the buyer works with. */
export const FAQ_WHO = {
  q: 'Will I work directly with Dinesh during the 90 days?',
  a: [
    "Your nutrition programme is personalised under Dinesh's guidance, with ongoing monitoring and support from his team.",
    "You'll receive personalised nutrition planning, daily meal monitoring, WhatsApp support, 30-day blood sugar reassessments and progress-based plan adjustments throughout your coaching journey.",
    'The exact schedule of personal consultations and progress reviews will be explained during your initial consultation.',
  ],
};

/** FAQ 8, verbatim. What the call is. */
export const FAQ_CONSULT = {
  q: 'What happens during the consultation?',
  a: [
    'During your consultation, Dinesh will understand your diabetes history, current medications, weight concerns, previous diet attempts, existing health conditions and daily food habits.',
    "He'll help you understand which areas may need attention and explain how his personalised 90-day nutrition programme could fit your individual health requirements.",
    "You'll also get clarity on the coaching process, expected commitment and next steps before deciding whether to enrol.",
  ],
};

/** What to have ready, from the Day 1 assessment (guarantee), What's Included 2 and FAQ 8, in their words. */
export const HAVE_READY: { title: string; body: string }[] = [
  {
    title: 'Your blood reports',
    body: 'Your HbA1c, fasting blood sugar and other relevant health markers.',
  },
  {
    title: 'Your current medications',
    body: 'Your diabetes history, current medications and existing health conditions.',
  },
  {
    title: 'Your previous diet attempts',
    body: 'Your weight concerns and the diets you have already tried.',
  },
  {
    title: 'Your daily food habits',
    body: 'Your eating habits and daily routine.',
  },
];
