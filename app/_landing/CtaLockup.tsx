import { site } from '@/lib/site';
import { CTA_LINES } from './cta';
import { ArrowRightIcon, FlameIcon, PercentBadgeIcon, StarIcon } from './icons';
import { OfferTimer } from './OfferTimer';

/**
 * The CTA lockup, identical at every occurrence: button, the copy's three
 * risk badges, the offer countdown. Badge labels verbatim; emoji become glyphs.
 */
const BADGES = [
  { label: '100% Money-Back Guarantee', Icon: StarIcon, tone: 'sdp-risk-icon-star' },
  { label: '5000+ Clients Guided Globally', Icon: FlameIcon, tone: 'sdp-risk-icon-flame' },
  { label: '100% Personalised Nutrition Approach', Icon: PercentBadgeIcon, tone: 'sdp-risk-icon-brand' },
] as const;

export function CtaButton() {
  return (
    <a className="sdp-cta" href={site.checkoutUrl} data-cta>
      <span className="cta-label">
        <span className="cta-l">{CTA_LINES[0]}</span> <span className="cta-l">{CTA_LINES[1]}</span>
      </span>
      <span className="arrow" aria-hidden>
        <ArrowRightIcon />
      </span>
    </a>
  );
}

export function CtaLockup() {
  return (
    <div className="sdp-lockup">
      <CtaButton />
      <div className="sdp-risk-strip">
        {BADGES.map(({ label, Icon, tone }) => (
          <span className="sdp-risk-badge" key={label}>
            <span className={`sdp-risk-icon ${tone}`} aria-hidden>
              <Icon />
            </span>
            {label}
          </span>
        ))}
      </div>
      <OfferTimer />
    </div>
  );
}
