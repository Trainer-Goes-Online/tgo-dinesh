import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';
import { EMAIL_LABEL, LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'The ₹91 consultation booking fee and the 100% Money-Back Guarantee.',
  robots: { index: false, follow: false },
};

const SupportEmail = () =>
  LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : <>{EMAIL_LABEL}</>;

/* Client-supplied policy text (funnel-copy/02-refund.md), verbatim. Do not rewrite. */
const CLAUSES: Clause[] = [
  {
    id: 'booking-fee',
    heading: '1. The ₹91 Consultation Booking Fee',
    nav: 'The ₹91 booking fee',
    body: (
      <>
        <p>
          The ₹91 paid on this website is a one-time booking fee for your initial 1-on-1 consultation with
          Dinesh Vernekar.
        </p>
        <p>
          Dinesh works with a limited number of individuals who are genuinely committed to improving their
          health. During the consultation, he assesses your health concerns, individual requirements and
          suitability for his personalised coaching programme.
        </p>
        <p>
          If you are interested in joining the programme but Dinesh determines that you are not a suitable fit
          and chooses not to accept you as a client, your ₹91 consultation booking fee will be refunded in full.
        </p>
        <p>
          This booking fee is separate from the 90-day coaching programme, which you may choose to enrol in
          following your consultation.
        </p>
        <p>
          Other consultation-related cancellation and refund requests will be reviewed in accordance with our
          booking terms and applicable law.
        </p>
      </>
    ),
  },
  {
    id: 'money-back-guarantee',
    heading: '2. Our 90-Day Money-Back Guarantee',
    nav: 'The 90-day guarantee',
    body: (
      <>
        <p>At the beginning of your programme, we assess your starting point across areas such as:</p>
        <ul>
          <li>Current HbA1c and fasting blood sugar levels</li>
          <li>Diabetes history and current medications</li>
          <li>Current weight, body composition and weight-loss history</li>
          <li>Insulin resistance, high blood pressure and other existing health concerns</li>
          <li>Relevant blood reports and metabolic health markers</li>
          <li>Food habits, nutritional requirements and daily routine</li>
          <li>Individual health and weight-management goals</li>
        </ul>
        <p>
          Based on this assessment, Dinesh and his team will establish realistic and measurable health goals for
          your 90-day programme.
        </p>
        <p>
          These may include improvements in HbA1c, fasting blood sugar, weight and other relevant metabolic
          health indicators.
        </p>
        <p>If you:</p>
        <ul>
          <li>Complete your initial 90-day programme</li>
          <li>Follow your personalised nutrition plan consistently</li>
          <li>Submit your daily meal pictures for monitoring</li>
          <li>Complete the required blood tests and progress assessments</li>
          <li>Attend scheduled consultations and progress reviews</li>
          <li>Implement the agreed nutrition recommendations throughout the programme</li>
        </ul>
        <p>
          and do not achieve your agreed health goals, you will qualify for a 100% refund of your coaching
          programme fee, provided you meet the eligibility requirements outlined in this policy.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    heading: '3. Eligibility Requirements',
    nav: 'Eligibility',
    body: (
      <>
        <p>To qualify for the 100% Money-Back Guarantee, you must:</p>
        <ul>
          <li>Follow your personalised nutrition plan consistently throughout the programme.</li>
          <li>Submit pictures of your breakfast, lunch and dinner as required for daily meal monitoring.</li>
          <li>Complete the initial blood tests and scheduled 30-day blood sugar assessments.</li>
          <li>Share the required blood reports, weight updates and other relevant progress information.</li>
          <li>Attend scheduled consultations and progress reviews.</li>
          <li>
            Implement the agreed nutrition recommendations and subsequent plan adjustments provided by Dinesh and
            his team.
          </li>
          <li>Complete the initial 90-day programme from your official start date.</li>
          <li>
            Remain actively engaged and communicate any difficulties or health concerns that may affect your
            progress.
          </li>
          <li>Continue prescribed medical treatment unless your treating doctor recommends otherwise.</li>
        </ul>
        <p>
          The guarantee applies when the agreed programme has been followed consistently and the established
          health goals remain unmet.
        </p>
      </>
    ),
  },
  {
    id: 'health-goals',
    heading: '4. Your Personalised Health Goals',
    nav: 'Your health goals',
    body: (
      <>
        <p>
          The same blood sugar targets, weight-loss requirements and metabolic health improvements are not
          appropriate for every individual.
        </p>
        <p>
          For one client, the focus may be on reducing elevated HbA1c and fasting blood sugar levels. For
          another, it may involve losing excess body fat, improving blood sugar regulation or addressing other
          relevant metabolic health markers.
        </p>
        <p>
          Your goals will be established based on your initial blood reports, medical history, current
          medications, starting weight and individual health requirements.
        </p>
        <p>
          The specific and measurable goals agreed upon and documented at the beginning of your programme will
          form the basis of your Money-Back Guarantee.
        </p>
        <p>
          The specific improvement targets, assessment criteria and conditions for determining whether your
          agreed health goals have been achieved, including how partial achievement will be assessed, will be
          communicated and agreed upon at the beginning of your programme.
        </p>
        <p>
          The advertised weight-loss range and HbA1c reduction figures are not universal targets applicable to
          every client.
        </p>
        <p>
          Complete diabetes remission, discontinuation of medications or achieving a specific blood sugar reading
          within 90 days are not guaranteed outcomes of the programme.
        </p>
      </>
    ),
  },
  {
    id: 'how-it-works',
    heading: '5. How the Money-Back Guarantee Works',
    nav: 'How the guarantee works',
    body: (
      <>
        <p>
          If you have completed the initial 90-day programme, consistently fulfilled the participation
          requirements and have not achieved your agreed health goals, Dinesh and his team will review your
          progress and eligibility for a refund.
        </p>
        <p>The review will consider:</p>
        <ul>
          <li>Your initial health assessment and agreed goals</li>
          <li>Your baseline and subsequent blood test reports</li>
          <li>Progress achieved during the 90-day programme</li>
          <li>Daily meal monitoring and participation records</li>
          <li>Consistency in following your personalised nutrition plan</li>
          <li>Completion of scheduled consultations and progress assessments</li>
          <li>Any relevant medical or personal circumstances affecting your progress</li>
        </ul>
        <p>
          Your results will be evaluated against the measurable health goals and assessment criteria agreed upon
          at the beginning of your programme.
        </p>
        <p>
          If you meet the eligibility requirements but have not achieved your agreed health goals, you will
          receive a 100% refund of the coaching programme fee paid by you.
        </p>
        <p>The 90-day Money-Back Guarantee applies exclusively to the coaching programme fee.</p>
        <p>
          Separately incurred expenses, such as laboratory tests, medical consultations and other third-party
          expenses, are not covered under this guarantee, except where required by applicable law.
        </p>
        <p>
          Refunds relating to the initial ₹91 consultation booking fee are governed separately under Section 1 of
          this policy.
        </p>
      </>
    ),
  },
  {
    id: 'refunds-cancellations',
    heading: '6. Refunds & Cancellations',
    nav: 'Refunds & cancellations',
    body: (
      <>
        <p>
          Once you enrol in the 90-day coaching programme, your personalised assessment, blood report analysis,
          nutrition planning and coaching services begin.
        </p>
        <p>
          The Money-Back Guarantee is a results-based guarantee that applies upon completion of the initial
          90-day programme, subject to the eligibility requirements outlined in this policy.
        </p>
        <p>
          Voluntary cancellation, withdrawal or discontinuation before completing the initial 90 days does not
          automatically qualify for a refund under the Money-Back Guarantee.
        </p>
        <p>
          Requests for early cancellation or refunds will be reviewed in accordance with the applicable terms of
          enrolment and any rights provided by law.
        </p>
      </>
    ),
  },
  {
    id: 'guarantee-exclusions',
    heading: '7. Situations Where the Money-Back Guarantee Does Not Apply',
    nav: 'When the guarantee does not apply',
    body: (
      <>
        <p>A refund under the Money-Back Guarantee may not be available if:</p>
        <ul>
          <li>The personalised nutrition plan was not followed consistently.</li>
          <li>Required daily meal pictures or progress updates were repeatedly not submitted.</li>
          <li>Scheduled blood tests or progress assessments were not completed.</li>
          <li>Scheduled consultations or progress reviews were repeatedly missed.</li>
          <li>Agreed nutrition recommendations and plan adjustments were repeatedly not implemented.</li>
          <li>The programme was discontinued before completing the initial 90 days.</li>
          <li>The client became inactive or did not provide sufficient information to assess progress.</li>
          <li>
            The client provided materially inaccurate or incomplete information regarding their health history,
            medications or relevant medical conditions.
          </li>
        </ul>
        <p>
          If your programme is interrupted because of travel, work commitments, illness or other personal
          circumstances, Dinesh and his team will review the situation individually to determine whether an
          adjustment, pause or extension is appropriate.
        </p>
        <p>Any changes to the programme schedule or guarantee eligibility must be mutually agreed upon and documented.</p>
        <p>
          Medically necessary changes to your diet, medications or programme participation, as advised by your
          treating doctor, will be reviewed individually and will not automatically disqualify you from the
          guarantee.
        </p>
      </>
    ),
  },
  {
    id: 'medical-care',
    heading: '8. Diabetes Management & Medical Care',
    nav: 'Diabetes management & medical care',
    body: (
      <>
        <p>
          Our programme focuses on improving nutrition, blood sugar regulation, weight management, insulin
          sensitivity and overall metabolic health.
        </p>
        <p>
          It does not replace medical diagnosis, prescribed medication, diabetes treatment or advice from your
          treating doctor or other qualified healthcare professional.
        </p>
        <p>
          While some individuals with Type 2 Diabetes may achieve significant improvements in blood sugar control
          and, in appropriate cases, diabetes remission, individual outcomes vary.
        </p>
        <p>
          Complete diabetes reversal, a medication-free life or discontinuation of prescribed medications within
          90 days, or any other specific timeline, cannot be guaranteed.
        </p>
        <p>
          Any reduction, adjustment or discontinuation of diabetes medications must be assessed and approved by
          your treating doctor.
        </p>
        <p>
          Our Money-Back Guarantee applies to the agreed and measurable health goals established at the beginning
          of your programme, not to complete diabetes remission or medication discontinuation.
        </p>
      </>
    ),
  },
  {
    id: 'request-refund',
    heading: '9. How To Request A Refund',
    nav: 'Requesting a refund',
    body: (
      <>
        <p>
          If Dinesh determines during your initial consultation that you are not a suitable fit for his coaching
          programme and chooses not to accept you as a client, your ₹91 consultation booking fee will be refunded
          in accordance with Section 1 of this policy.
        </p>
        <p>
          If you have completed your 90-day programme and believe you qualify for a refund under our Money-Back
          Guarantee, please contact our support team through your existing programme support channel or at:
        </p>
        <p>
          <SupportEmail />
        </p>
        <p>For programme-related refund requests, Dinesh and his team will review:</p>
        <ul>
          <li>Your initial assessment and agreed health goals</li>
          <li>Your baseline and follow-up blood reports</li>
          <li>Your progress throughout the programme</li>
          <li>Your participation and adherence records</li>
          <li>The outcomes achieved against your agreed health goals</li>
        </ul>
        <p>
          If you meet the eligibility requirements and your agreed goals remain unmet, the team will confirm your
          refund eligibility and communicate the next steps.
        </p>
        <p>
          Approved refunds will be processed within 15 calendar days from the date of refund approval, through
          the original payment method wherever possible.
        </p>
      </>
    ),
  },
  {
    id: 'commitment',
    heading: '10. Our Commitment',
    nav: 'Our commitment',
    body: (
      <>
        <p>We believe meaningful health transformations require commitment from both sides.</p>
        <p>
          From our side, we commit to providing personalised nutrition coaching, detailed blood report analysis,
          daily meal monitoring, ongoing guidance, regular progress assessments and nutrition adjustments based on
          your individual needs.
        </p>
        <p>
          From your side, we ask that you follow the agreed nutrition programme consistently, remain actively
          engaged and complete the required monitoring and participation steps.
        </p>
        <p>
          If you fulfil your commitments but do not achieve your agreed health goals within the initial 90 days,
          we will refund 100% of your coaching programme fee in accordance with this policy.
        </p>
        <p>That is our 100% Money-Back Guarantee.</p>
      </>
    ),
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title={
        <>
          Refund <em>Policy</em>
        </>
      }
      lede={
        <>
          <p>
            Our goal is to help you improve your blood sugar control, weight, insulin sensitivity and overall
            metabolic health through a personalised 90-day nutrition programme.
          </p>
          <p>
            Because every individual begins with different health conditions, blood sugar levels, medication
            requirements and weight-loss needs, we do not promise identical results for everyone.
          </p>
          <p>
            Instead, we assess your starting point, establish realistic and measurable health goals, and create a
            personalised 90-day nutrition plan based on your individual requirements.
          </p>
          <p>
            That is why we back our programme with a 100% Money-Back Guarantee, where eligible clients who
            consistently follow the programme but do not achieve their agreed health goals receive a full refund
            of their coaching programme fee.
          </p>
        </>
      }
      clauses={CLAUSES}
      close={{
        heading: (
          <>
            Questions about the <em>guarantee</em>?
          </>
        ),
        body: 'Write to us at the email address below.',
      }}
    />
  );
}
