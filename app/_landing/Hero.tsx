import type { CSSProperties } from 'react';
import { feeLabel } from '@/lib/site';
import { asset } from './asset-version';
import { CtaLockup } from './CtaLockup';
import { CalendarIcon } from './icons';

/**
 * BEAT 1 · hero.
 *
 * Copy order, fixed: the Diabetes Mukkt Bharat logo (top left),
 * audience pill, the H1 (four result lines, then the qualifier), deck, lead,
 * the copy's two rows of three concerns, the pull-quote, CTA lockup,
 * credibility table, plus Dinesh's hero composite (supplied by Atul) after the
 * concerns. The copy names no VSL, so none is built.
 */
const CHIP_ROWS = [
  ['Type 2 Diabetes', 'Excess Weight', 'High Blood Pressure'],
  ['Insulin Resistance', 'Stubborn Belly Fat', 'High Cholesterol'],
] as const;

const CREDS = [
  { num: '5000+ Clients', lbl: 'Guided Globally' },
  { num: '10+ Years', lbl: 'Coaching Experience' },
  { num: '100%', lbl: 'Personalised Nutrition Approach' },
] as const;

const LOGO = { src: '/brand/dmb-logo.webp', w: 640, h: 533 };

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <div className="sdp-hero-top">
          <div className="sdp-hero-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(LOGO.src)} alt="Diabetes Mukkt Bharat" width={LOGO.w} height={LOGO.h} decoding="async" />
          </div>

          <div className="sdp-eyebrow-pill">
            <span className="glowdot" aria-hidden />
            <span>For Indians With Type 2 Diabetes &amp; Excess Weight</span>
          </div>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-h1-l1">
            Lose <em>5–15 Kgs</em>,
          </span>
          <span className="sdp-h1-l1">
            Lower Your <b className="hl-g">HbA1c</b> By <em>Up To 40%</em> &amp;
          </span>
          <span className="sdp-h1-l1">Reduce <b className="hl-g">Medication Dependency</b></span>
          <span className="sdp-h1-l1 sdp-h1-time">
            <span className="sdp-time-stamp">
              <CalendarIcon size={28} />
              <span>
                In <b>90 days</b>
              </span>
            </span>
          </span>
          <span className="sdp-h1-l2">Without Being Put On A Diet Of Salads, Diet Powders &amp; Bland Food</span>
        </h1>

        <p className="sdp-hero-sub" data-sdp-reveal style={d('.12s')}>
          Through a <strong>90-day personalised nutrition programme</strong> designed to help Indians take
          control of diabetes, regain their health &amp; create results that last.
        </p>

        <p className="sdp-hero-lead" data-sdp-reveal style={d('.15s')}>
          <strong>Dinesh has guided 5,000+ clients across India, USA, UK, Australia &amp; Sweden</strong>,
          including those dealing with concerns such as:
        </p>

        <div
          className="sdp-hero-markers"
          data-sdp-reveal
          style={d('.17s')}
          aria-label="Concerns clients were dealing with"
        >
          {CHIP_ROWS.map((row, r) => (
            <div className="sdp-hero-markers-row" key={r}>
              {row.map((m) => (
                <span className="sdp-marker-chip" key={m}>
                  <span className="sdp-marker-dot" aria-hidden />
                  {m}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="sdp-hero-portrait" data-sdp-reveal style={d('.2s')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/dinesh/dinesh-hero.webp')}
            alt="Dinesh Vernekar: 5000+ lives guided globally, 10+ years of coaching experience, 1 mission: Diabetes Mukkt Bharat"
            width={1200}
            height={902}
            decoding="async"
          />
        </div>

        <blockquote className="sdp-hero-quote" data-sdp-reveal style={d('.22s')}>
          <p>&ldquo;<b>Type 2 Diabetes</b> Is The <b>Easiest</b> Disease To <em>REVERSE</em>&rdquo;</p>
        </blockquote>

        <div data-sdp-reveal style={d('.26s')}>
          <CtaLockup />
        </div>

        <div className="sdp-cred-row" data-sdp-reveal style={d('.34s')}>
          {CREDS.map((c) => (
            <div className="sdp-cred-card" key={c.num}>
              <div className="sdp-cred-num">{c.num}</div>
              <div className="sdp-cred-lbl">{c.lbl}</div>
            </div>
          ))}
          <div className="sdp-cred-card is-price">
            <div className="sdp-cred-num">{feeLabel}</div>
            <div className="sdp-cred-lbl">To Start</div>
          </div>
        </div>
      </div>
    </section>
  );
}
