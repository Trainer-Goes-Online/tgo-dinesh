import { fillRow, Rail, RailImage, type Shot } from './Rail';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 3b · they transformed their bodies too (§6 counter-scrolling
 * before/after rails, LIGHT). Row 1 left to right, row 2 right to left, as
 * the copy asks. Four per row in the copy.
 */
const slot = (n: number): Shot => ({
  src: `/before-after/ba-0${n}.webp`,
  w: 720,
  h: 720,
  alt: `Client before and after transformation ${n}`,
  label: `B/A ${n}`,
});

const ROW_1: Shot[] = [1, 2, 3, 4].map(slot);
const ROW_2: Shot[] = [5, 6, 7, 8].map(slot);

const row = (shots: Shot[]) => (inert: boolean) =>
  fillRow(shots).map(({ item, repeat }, i) => <RailImage key={`${item.alt}-${i}`} shot={item} inert={inert || repeat} />);

export function Transformations() {
  return (
    <section id="transformations" className="sdp-proof sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              They Didn&apos;t Just Improve Their Blood Sugar. <br className="sdp-br-desk" />
              <em>They Transformed Their Bodies Too.</em>
            </>
          }
          delay=".06s"
        />
      </div>

      <div className="sdp-ba-rails" data-sdp-reveal>
        <Rail dir="ltr" render={row(ROW_1)} />
        <Rail dir="rtl" render={row(ROW_2)} />
      </div>
    </section>
  );
}
