import { SectionMasthead } from './SectionMasthead';
import { PlusIcon } from './icons';

/**
 * BEAT 10 · FAQ (§5 ruled ledger, LIGHT). Native <details>, so it works
 * with no JS. Q1 opens on load. No "Most asked" pill: nobody has measured
 * which question is asked most. Each answer keeps the copy's paragraphs.
 */
const QA: { q: string; a: string[] }[] = [
  {
    q: 'Is it really possible to reverse Type 2 Diabetes?',
    a: [
      'Yes, Type 2 Diabetes remission is possible for some individuals through appropriate nutrition, weight management, lifestyle changes and medical care.',
      "Dinesh's programme focuses on improving insulin sensitivity, blood sugar regulation, body composition and overall metabolic health through personalised nutrition.",
      "However, the extent of improvement depends on how long you've had diabetes, your current health markers, medical history and consistency with the programme.",
    ],
  },
  {
    q: "I've been taking diabetes medications for years. Is this programme still suitable for me?",
    a: [
      "Absolutely. Many of Dinesh's clients approached him after years of living with diabetes and taking multiple medications.",
      'The programme is personalised around your current medications, HbA1c, fasting blood sugar, medical history and nutritional requirements, with the goal of improving your metabolic health and reducing medication dependency where medically appropriate.',
      'Any reduction or discontinuation of medication must be assessed and approved by your treating doctor.',
    ],
  },
  {
    q: 'Can I really lose 5–15 kgs and lower my HbA1c by up to 40% in 90 days?',
    a: [
      "Every individual's starting point and health requirements are different.",
      'Dinesh assesses your starting weight, HbA1c, blood sugar levels, medical history and other relevant health markers before establishing realistic, personalised goals for your 90-day programme.',
      'Your results will depend on your starting health condition, how your body responds and how consistently you follow the programme. The same numerical outcome cannot be guaranteed for everyone.',
    ],
  },
  {
    q: 'Will I have to give up rice, roti and my favourite Indian foods?',
    a: [
      "Absolutely not. Dinesh believes that managing diabetes shouldn't mean giving up the food you've enjoyed all your life.",
      'Your personalised nutrition plan can include rice, roti, dal, sabzi, non-vegetarian meals and other familiar Indian foods, with quantities and combinations adjusted to your nutritional requirements.',
      'The focus is on helping you understand what to eat, how much to eat and how to build eating habits you can sustain beyond the 90 days.',
    ],
  },
  {
    q: 'Do I need to join a gym or exercise every day to see results?',
    a: [
      'No. The core of this programme is personalised nutrition, and joining a gym is not compulsory.',
      'Dinesh primarily works on your nutritional intake, food choices and eating habits to support blood sugar control, weight management and metabolic health.',
      'Physical activity and strength training can complement your progress, and Dinesh can guide you on incorporating them based on your health, fitness level and daily schedule.',
    ],
  },
  {
    q: 'Will I work directly with Dinesh during the 90 days?',
    a: [
      "Your nutrition programme is personalised under Dinesh's guidance, with ongoing monitoring and support from his team.",
      "You'll receive personalised nutrition planning, daily meal monitoring, WhatsApp support, 30-day blood sugar reassessments and progress-based plan adjustments throughout your coaching journey.",
      'The exact schedule of personal consultations and progress reviews will be explained during your initial consultation.',
    ],
  },
  {
    q: "What if I don't achieve my agreed goals within 90 days?",
    a: [
      'Dinesh offers a 100% Money-Back Guarantee based on the measurable health markers agreed upon when you join.',
      "If you've consistently followed your personalised nutrition plan, shared your daily meal pictures and completed the required blood tests but haven't achieved the agreed improvements, you'll be eligible for a refund under the programme's money-back policy.",
      'The guarantee is based on personalised health markers, not complete diabetes remission or discontinuation of medications.',
    ],
  },
  {
    q: 'What happens during the consultation?',
    a: [
      'During your consultation, Dinesh will understand your diabetes history, current medications, weight concerns, previous diet attempts, existing health conditions and daily food habits.',
      "He'll help you understand which areas may need attention and explain how his personalised 90-day nutrition programme could fit your individual health requirements.",
      "You'll also get clarity on the coaching process, expected commitment and next steps before deciding whether to enrol.",
    ],
  },
];

export function Faq() {
  return (
    <section id="faq" className="sdp-faq sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Everything You Need To Know <br className="sdp-br-desk" />
              <em>Before Getting Started</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-faq-list">
          {QA.map((item, i) => (
            <details className="sdp-q" key={item.q} open={i === 0}>
              <summary className="sdp-q-head">
                <span className="sdp-q-text">
                  <span className="qn">{i + 1}.</span>
                  {item.q}
                </span>
                <span className="ic" aria-hidden>
                  <PlusIcon />
                </span>
              </summary>
              <div className="sdp-q-inner">
                {item.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
