import type { CSSProperties } from 'react';
import { asset } from './asset-version';
import { AwardIcon, PlateIcon, StarIcon, UsersIcon } from './icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEATS 5a / 5b · meet your diabetes & nutrition coach (DARK: authority).
 *
 * The media features sit below the photo and bio (Atul's call) as one static
 * row: a set, not a stream, and the copy gives no movement. 5a,
 * the pipe-separated credential lines, is a credential set, so it is a pill
 * row. 5b, the bio, is TEXT: prose set as prose.
 *
 * The Drive folder held three distinct press features (a fourth file is a
 * second crop of the Indian Express page) and no solo portrait, so PHOTO is
 * Dinesh speaking at an event until a portrait is supplied.
 */
type Pic = { src: string; w: number; h: number; alt: string };

const PHOTO: Pic = { src: '/dinesh/dinesh-stage.webp', w: 1200, h: 798, alt: 'Dinesh Vernekar speaking to an audience' };

const MEDIA: Pic[] = [
  { src: '/media/media-01.webp', w: 722, h: 600, alt: 'Sakal feature: Fitness Guru Dinesh Vernekar' },
  { src: '/media/media-02.webp', w: 483, h: 600, alt: 'The Indian Express: Older people need more presence at the gym than the young' },
  { src: '/media/media-03.webp', w: 562, h: 600, alt: 'Marathi newspaper feature: Fitness Funda with Dinesh Vernekar' },
];

const CREDS = [
  { Icon: AwardIcon, text: 'K11 Certified Master Trainer' },
  { Icon: PlateIcon, text: 'Sports & Clinical Nutritionist' },
  { Icon: UsersIcon, text: 'Special Population Trainer' },
  { Icon: StarIcon, text: 'Fitness Icon of the Year by Sakal Media' },
];

function MediaTile({ m }: { m: Pic }) {
  return (
    <div className="sdp-media-tile">
      {m.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(m.src)} alt={m.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />
      ) : (
        <MediaPlaceholder ratio={`${m.w} / ${m.h}`} label="Media Feature" />
      )}
    </div>
  );
}

export function Expert() {
  return (
    <section id="expert" className="sdp-coach sdp-dark">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="Meet Your Diabetes & Nutrition Coach"
          title={
            <>
              The Nutrition Expert Behind <br className="sdp-br-desk" />
              <em>5,000+ Health &amp; Fitness Journeys</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-coach-grid">
          <div className="sdp-coach-photo" data-sdp-reveal>
            {PHOTO.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(PHOTO.src)}
                alt={PHOTO.alt}
                width={PHOTO.w}
                height={PHOTO.h}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <MediaPlaceholder
                ratio={`${PHOTO.w} / ${PHOTO.h}`}
                label="Dinesh's solo picture"
                note="Portrait · 4:5 assumed"
              />
            )}
          </div>

          <div className="sdp-coach-body" data-sdp-reveal style={{ '--d': '.1s' } as CSSProperties}>
            <ul className="sdp-coach-creds" aria-label="Credentials">
              {CREDS.map(({ Icon, text }) => (
                <li key={text}>
                  <span className="ic" aria-hidden>
                    <Icon size={15} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <p className="lede">
              With <strong>10+ years</strong> of experience in exercise science &amp; nutrition,{' '}
              <strong>Dinesh Vernekar</strong> has helped individuals dealing with Type 2 Diabetes, excess
              weight, high blood pressure and other metabolic health concerns.
            </p>
            <p>
              His approach combines personalised nutrition, detailed blood report analysis and regular
              progress monitoring to help individuals improve their health while continuing to enjoy their
              regular Indian meals.
            </p>
            <p>
              Having guided over <strong>5,000 clients</strong> across India, USA, UK, Australia &amp;
              Sweden, Dinesh is now driven by a larger mission, <strong>Diabetes Mukkt Bharat</strong>, with
              a vision to make scientific nutrition education accessible to every Indian household and
              empower more people to take control of their health.
            </p>
          </div>
        </div>

        <div className="sdp-media-grid" aria-label="Media features" data-sdp-reveal>
          <div className="sdp-media-track">
            {MEDIA.map((m, i) => (
              <MediaTile key={i} m={m} />
            ))}
            {/* Phone loop's second set; hidden on desktop and from assistive tech. */}
            <div className="sdp-media-dup" aria-hidden>
              {MEDIA.map((m, i) => (
                <MediaTile key={i} m={{ ...m, alt: '' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
