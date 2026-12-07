import type { CSSProperties } from 'react';
import { ClickToPlay } from './ClickToPlay';
import { StarIcon } from './icons';
import { fillRow, Rail } from './Rail';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEATS 3 / 4 · proof A: their stories (LIGHT-ALT).
 *
 * Two forms, as the copy separates them:
 *  · six video testimonials (Atul supplied six against the copy's four):
 *    two per row on desktop, one below the other on phones. Posters are the
 *    Vimeo thumbnails.
 *  · the named written stories, moving left to right. Each is a paragraph,
 *    so the row runs slowly and holds still on hover or tap. The stories
 *    carry figures inside sentences, so they stay sentences.
 *
 * The copy has two written stories now and three "skip for now"; add them to
 * STORIES when supplied. Two cards are repeated to outrun a wide screen.
 */
type Testimonial = { label: string; vimeoId?: string; poster?: string };

const vt = (name: string, vimeoId: string): Testimonial => ({
  label: `${name}'s video testimonial`,
  vimeoId,
  poster: `/video-testimonials/vt-${name.toLowerCase()}.webp`,
});

const VIDEOS: Testimonial[] = [
  vt('Anil', '1251593679'),
  vt('Sushma', '1251593800'),
  vt('Seema', '1251593732'),
  vt('Nadeem', '1251593678'),
  vt('Deepak', '1251593677'),
  vt('Bhavesh', '1251593681'),
];
const VIDEO_RATIO = '9 / 16';

type Story = { name: string; meta: string; story: string };

const STORIES: Story[] = [
  {
    name: 'Bhavesh',
    meta: '41 | IT Professional',
    story:
      "Bhavesh reduced his blood glucose levels from 254 mg/dL to 100 mg/dL in 12 months. Through Dinesh's personalised nutrition plan and strength training, he also reduced excess body fat, improved his cholesterol profile and experienced better energy levels, all while building healthier eating habits that he could sustain.",
  },
  {
    name: 'Nadeem',
    meta: '39 | Business Owner',
    story:
      "After losing his elder brother to diabetes-related complications, Nadeem was diagnosed with Type 2 Diabetes, with blood sugar levels reaching 400 mg/dL. Within one year, he achieved doctor-confirmed diabetes remission, came off his medications under medical supervision & underwent a remarkable six-pack transformation through Dinesh's personalised nutrition and lifestyle programme.",
  },
];

const STORY_ROW = fillRow(STORIES, 6);

function StoryCard({ s, inert }: { s: Story; inert: boolean }) {
  return (
    <article className="sdp-story" tabIndex={inert ? -1 : 0} aria-label={inert ? undefined : `${s.name}'s story`} aria-hidden={inert || undefined}>
      <header className="sdp-story-head">
        <div>
          <h3 className="sdp-story-name">{s.name}</h3>
          <span className="sdp-story-meta">{s.meta}</span>
        </div>
        <span className="sdp-story-stars" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((n) => (
            <StarIcon key={n} size={14} />
          ))}
        </span>
      </header>
      <p className="sdp-story-text">{s.story}</p>
    </article>
  );
}

export function Stories() {
  return (
    <section id="stories" className="sdp-proof sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Before You Accept Diabetes <br className="sdp-br-desk" />
              As A Lifelong Struggle, <em>See Their Stories.</em>
            </>
          }
          sub="From uncontrolled blood sugar & years of medication to healthier, more confident lives."
          delay=".06s"
        />

        <ol className="sdp-vt-list" aria-label="Video testimonials">
          {VIDEOS.map((v, i) => (
            <li className="sdp-vt" key={v.label} data-sdp-reveal style={{ '--d': `${0.04 + i * 0.04}s` } as CSSProperties}>
              <ClickToPlay
                vimeoId={v.vimeoId}
                poster={v.poster}
                ratio={VIDEO_RATIO}
                label={v.label}
                note="9:16 assumed · video + poster frame"
                discSize={20}
              />
            </li>
          ))}
        </ol>
      </div>

      <div className="sdp-story-rail" data-sdp-reveal>
        <Rail
          dir="ltr"
          seconds={90}
          className="sdp-story-row"
          render={(inert) =>
            STORY_ROW.map(({ item, repeat }, i) => <StoryCard key={`${item.name}-${i}`} s={item} inert={inert || repeat} />)
          }
        />
      </div>
    </section>
  );
}
