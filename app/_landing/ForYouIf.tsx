import type { CSSProperties } from 'react';
import { CtaLockup } from './CtaLockup';
import { CheckIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 2 · this is for you if (§2, one-sided ✓ self-recognition list).
 * The copy disqualifies nobody, so no ✗ column. Each row's opening clause is
 * set bold at the sentence's own seam; every word is the copy's.
 */
const ITEMS = [
  {
    head: "You've been taking diabetes medications for months or years,",
    body: 'but your blood sugar levels are still a concern, and you want to reduce your dependency on medications.',
  },
  {
    head: 'You started with just one diabetes medication,',
    body: "but over the years, the number of medications or their dosages have only increased, and you're concerned about how this will progress.",
  },
  {
    head: 'Your doctor has advised you to lose weight to better manage your diabetes,',
    body: "but despite trying multiple diets, you're struggling to lose those stubborn kilos.",
  },
  {
    head: "You're dealing with high HbA1c, excess belly fat, insulin resistance, high blood pressure or high cholesterol",
    body: 'and want to address these interconnected health concerns.',
  },
  {
    head: "You've been advised to cut down on rice, roti and your favourite foods,",
    body: 'but find it difficult to sustain a diet that is so different from what your family eats.',
  },
  {
    head: 'You have a demanding job',
    body: 'and barely enough time to prepare separate diet meals, visit the gym or follow complicated health routines.',
  },
  {
    head: 'You want a personalised nutrition approach',
    body: 'that helps you manage your blood sugar, lose excess weight & achieve lasting health improvements alongside your medical care.',
  },
] as const;

export function ForYouIf() {
  return (
    <section id="for-you" className="sdp-who sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="For Indians Struggling With Type 2 Diabetes & Excess Weight"
          title={
            <>
              This Is For You <em>If:</em>
            </>
          }
          delay=".06s"
        />

        <ul className="sdp-who-list">
          {ITEMS.map((it, i) => (
            <li key={it.head} data-sdp-reveal style={{ '--d': `${0.04 + i * 0.05}s` } as CSSProperties}>
              <span className="ck" aria-hidden>
                <CheckIcon />
              </span>
              <span>
                <strong>{it.head}</strong> {it.body}
              </span>
            </li>
          ))}
        </ul>

        <div className="sdp-who-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
