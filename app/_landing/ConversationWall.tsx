import type { CSSProperties } from 'react';
import { CtaLockup } from './CtaLockup';
import { fillRow, Rail, RailImage, type Shot } from './Rail';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 4b · proof B: the report wall (§6 volume, LIGHT-ALT). The claim is the
 * count ("Thousands Of Lives Touched"), so the form is the counter-scrolling
 * wall: Report 1 to 4 left to right, Report 5 to 8 right to left, as the
 * copy asks.
 */
const slot = (n: number): Shot => ({
  src: `/reports/report-0${n}.webp`,
  w: n === 2 ? 428 : 760,
  h: 760,
  alt: `Client health report ${n}`,
  label: `Report ${n}`,
});

const ROW_1: Shot[] = [1, 2, 3, 4].map(slot);
const ROW_2: Shot[] = [5, 6, 7, 8].map(slot);

const row = (shots: Shot[]) => (inert: boolean) =>
  fillRow(shots).map(({ item, repeat }, i) => <RailImage key={`${item.alt}-${i}`} shot={item} inert={inert || repeat} />);

export function ConversationWall() {
  return (
    <section id="reports" className="sdp-wa sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Thousands Of Lives Touched. <br className="sdp-br-desk" />
              Hundreds Of Health <em>Transformations.</em>
            </>
          }
          sub="Here's a small glimpse into our clients' journeys."
          delay=".06s"
        />
      </div>

      <div className="sdp-wa-rows" data-sdp-reveal style={{ '--d': '.12s' } as CSSProperties}>
        <Rail dir="ltr" render={row(ROW_1)} />
        <Rail dir="rtl" render={row(ROW_2)} />
      </div>

      <div className="sdp-wrap">
        <div className="sdp-proof-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
