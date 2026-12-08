import { asset } from './asset-version';
import { StarIcon } from './icons';

/**
 * BEAT 0b · trust row (§12, hairline chip row): "[Photos] ★★★★★ 5.0 Review".
 *
 * AVATARS: 01-03 are client face crops from the video testimonial posters
 * (Sushma, Nadeem, Bhavesh). 04-05 are Unsplash stock (Atul, 2026-12-08):
 * unsplash.com/photos/NTMePVo_Z_I and unsplash.com/photos/zXR0fNWHDDQ.
 */
const LOGO = { src: '/brand/dmb-logo.webp', w: 640, h: 533 };

const AVATARS: string[] = [
  '/avatars/av-01.webp',
  '/avatars/av-02.webp',
  '/avatars/av-03.webp',
  '/avatars/av-04.webp',
  '/avatars/av-05.webp',
];

export function TrustRow() {
  return (
    <div className="sdp-trust-strip">
      {/* Phone only: the logo sits left of the trust items (moved out of the hero). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sdp-trust-logo" src={asset(LOGO.src)} alt="Diabetes Mukkt Bharat" width={LOGO.w} height={LOGO.h} decoding="async" />
      <div className="sdp-trust-items">
        <div className="sdp-trust-avatars" aria-hidden>
          {AVATARS.map((src, i) => (
            <span
              key={i}
              className={`sdp-trust-avatar${src ? '' : ' is-empty'}`}
              style={src ? { backgroundImage: `url("${asset(src)}")` } : undefined}
            />
          ))}
        </div>

        <div className="sdp-trust-item">
          <span className="sdp-trust-stars" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon key={i} size={13} />
            ))}
          </span>
          <span>
            <b>5.0</b> Review
          </span>
        </div>
      </div>
    </div>
  );
}
