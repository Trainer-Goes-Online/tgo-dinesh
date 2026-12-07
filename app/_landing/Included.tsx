import type { CSSProperties, ReactNode } from 'react';
import { CtaLockup } from './CtaLockup';
import {
  BloodDropIcon,
  ChatSupportIcon,
  ClipboardPulseIcon,
  MealCameraIcon,
  PlateIcon,
  TrendIcon,
} from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 7 · what's included (§3 accumulation, LIGHT). Six components that
 * run together, so one distinct glyph per card and NO ordinal (blueprint
 * beat 7): the copy's "1." to "6." are dropped. Titles and descriptions
 * verbatim.
 */
const ITEMS: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: 'COMPLETE HEALTH & MEDICAL HISTORY ASSESSMENT',
    desc: 'We begin by understanding your diabetes history, current medications, weight concerns, existing health conditions, eating habits and daily routine to identify what needs attention and establish a clear starting point for your 90-day programme.',
    icon: <ClipboardPulseIcon />,
  },
  {
    title: 'DETAILED BLOOD WORK & REPORT ANALYSIS',
    desc: 'We review your HbA1c, fasting blood sugar and other relevant health markers to understand your current metabolic health, identify areas that need attention and create a nutrition strategy based on your individual requirements.',
    icon: <BloodDropIcon />,
  },
  {
    title: 'PERSONALISED NUTRITION & WEIGHT-LOSS PLAN',
    desc: 'Get a personalised nutrition plan based on your blood reports, health conditions, nutritional requirements and food preferences, designed to improve blood sugar control and reduce excess body fat while allowing you to enjoy rice, roti and your favourite home-cooked meals.',
    icon: <PlateIcon />,
  },
  {
    title: 'DAILY MEAL MONITORING & NUTRITION GUIDANCE',
    desc: 'Share pictures of your breakfast, lunch & dinner every day with our team for regular meal monitoring and feedback. Receive guidance on food choices, portion sizes and meal combinations to help you stay consistent with your nutrition plan.',
    icon: <MealCameraIcon />,
  },
  {
    title: '30-DAY BLOOD SUGAR ASSESSMENTS & PLAN ADJUSTMENTS',
    desc: 'Your HbA1c, fasting blood sugar and relevant health markers are reassessed at 30-day intervals to understand how your body is responding to the programme. Your nutritional intake and meal plan are adjusted based on your actual progress rather than following the same diet for all 90 days.',
    icon: <TrendIcon />,
  },
  {
    title: 'DIRECT ACCOUNTABILITY & ONGOING SUPPORT',
    desc: 'Stay connected through a dedicated WhatsApp support group where you can ask questions, clarify doubts about your nutrition plan, discuss everyday challenges and receive ongoing guidance from Dinesh and his team throughout your 90-day journey.',
    icon: <ChatSupportIcon />,
  },
];

export function Included() {
  return (
    <section id="included" className="sdp-prog sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              What&apos;s Included In Your <br className="sdp-br-desk" />
              <em>90-Day</em> Diabetes &amp; Weight Management Programme
            </>
          }
          sub="Six personalised components designed to help you improve blood sugar control, lose excess body fat & achieve lasting results."
          delay=".06s"
        />

        <div className="sdp-prog-grid">
          {ITEMS.map((it, i) => (
            <article
              className="sdp-prog-card"
              key={it.title}
              data-sdp-reveal
              style={{ '--d': `${0.04 + (i % 3) * 0.06}s` } as CSSProperties}
            >
              <span className="sdp-prog-icon" aria-hidden>
                {it.icon}
              </span>
              <h3 className="sdp-prog-title">{it.title}</h3>
              <p className="sdp-prog-desc">{it.desc}</p>
            </article>
          ))}
        </div>

        <div className="sdp-prog-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
