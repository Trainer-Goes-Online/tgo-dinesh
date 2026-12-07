import type { CSSProperties } from 'react';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { CtaLockup } from './CtaLockup';
import { CalendarIcon } from './icons';

/**
 * BEAT 11 · finale (DARK, the premium peak, closing-stage depth weld).
 * The copy ends at the FAQ with no closing line, so the peak repeats the
 * hero H1 verbatim rather than inventing one. `id="finale"` is what the
 * sticky bar watches to step aside.
 */
export function Finale() {
  return (
    <section id="finale" className="sdp-finale sdp-dark">
      <div className="sdp-wrap sdp-finale-inner">
        <h2 className="sdp-h1" data-sdp-reveal>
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
        </h2>

        <div data-sdp-reveal style={{ '--d': '.1s' } as CSSProperties}>
          <CtaLockup />
        </div>

        <div className="sdp-colophon">
          <SiteFooter folded />
        </div>
      </div>
    </section>
  );
}
