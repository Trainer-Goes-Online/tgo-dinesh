import { CtaLockup } from './CtaLockup';
import { CheckIcon, ShieldCheckIcon } from './icons';

/**
 * BEAT 8 · guarantee (seal card, DARK: risk).
 * The promise is an assurance, so it is type. "What We Ask In Return" is a
 * set of terms, so it earns rows. The fifth term has no explanation in the
 * copy and gets none.
 */
const ASKS = [
  {
    head: 'Your starting point is assessed on Day 1.',
    body: 'We assess your HbA1c, fasting blood sugar, weight, current medications and other relevant health markers to understand where you stand.',
  },
  {
    head: 'Your 90-day goals are personalised.',
    body: 'Dinesh & team create a nutrition plan with clear blood sugar, weight-loss and metabolic health goals based on your starting point.',
  },
  {
    head: 'You follow the programme consistently.',
    body: 'Follow your personalised nutrition plan, share your daily meal pictures and complete the required blood tests.',
  },
  {
    head: 'Your progress is tracked throughout.',
    body: 'We review your HbA1c, fasting blood sugar, weight and agreed health markers at regular intervals, adjusting your nutrition plan based on how your body responds.',
  },
  { head: 'Your 90 days begin from your programme start date.' },
] as const;

export function Guarantee() {
  return (
    <section id="guarantee" className="sdp-guar sdp-dark">
      <div className="sdp-wrap">
        <div className="sdp-guarantee-card" data-sdp-reveal>
          <div className="sdp-guarantee-icon" aria-hidden>
            <ShieldCheckIcon size={42} />
          </div>

          <h2 className="sdp-h2 sdp-guarantee-h">
            100% <em>Money-Back</em> Guarantee
          </h2>

          <p className="sdp-guarantee-promise">
            Improve Your Agreed Health Markers In 90 Days. <br />
            Or Get Your Money Back.
          </p>

          <div className="sdp-ask">
            <h3 className="sdp-ask-title">What We Ask In Return</h3>
            <ul>
              {ASKS.map((a) => (
                <li className="sdp-ask-row" key={a.head}>
                  <span className="sdp-ask-ck" aria-hidden>
                    <CheckIcon />
                  </span>
                  <div>
                    <strong className="sdp-ask-head">{a.head}</strong>
                    {'body' in a && <p>{a.body}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sdp-guar-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
