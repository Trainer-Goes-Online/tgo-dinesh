'use client';

/**
 * /checkout
 *
 *   mount            -> trackBeginCheckout() + trackAddToCart()
 *   submit           -> trackInitiateCheckout()
 *                    -> POST /api/razorpay/create-order
 *                    -> new window.Razorpay({...}).open()
 *   handler(payment) -> /book-a-call?p=<payment_id>
 *
 * The handler only navigates. Purchase belongs to the webhook.
 */

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import { feeLabel, site } from '@/lib/site';
import { LEGAL } from '@/lib/legal';
import { OFFER_PENDING, START_COVERS, START_TITLE } from '@/lib/offer';
import { ADDONS, addonCta, addonsTotalRupees, inr, type AddonId } from '@/lib/addons';
import { collectSignals } from '@/lib/client-signals';
import { trackAddToCart, trackBeginCheckout, trackInitiateCheckout } from '@/lib/track';
import { asset } from '@/app/_landing/asset-version';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { PaymentLogos } from '@/components/shared/PaymentLogos';
import {
  ArrowRightIcon,
  CardIcon,
  CheckIcon,
  LockIcon,
  StarIcon,
} from '@/components/shared/icons';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

// Side-profile crop from the event photo until a portrait is supplied.
const PHOTO_SRC = '/dinesh/dinesh-headshot.webp';

/** Razorpay renders `image` in its own iframe, so it must be an absolute url. */
const SQUARE_LOGO = '/brand/dmb-square.png';

/* Short titles over the client's verbatim lines from lib/offer.ts. */
const INCLUDED: { n: string; t: string; d: string }[] = [
  { n: '01', t: 'Your health history', d: START_COVERS[0] },
  { n: '02', t: 'What needs attention', d: START_COVERS[1] },
  { n: '03', t: 'Your 90-day fit', d: START_COVERS[2] },
  { n: '04', t: 'Your next steps, before you decide', d: START_COVERS[3] },
];

const RZP_SDK = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${RZP_SDK}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const el = document.createElement('script');
    el.src = RZP_SDK;
    el.async = true;
    el.onload = () => resolve(true);
    el.onerror = () => resolve(false);
    document.body.appendChild(el);
  });
}

/* ISO-2 travels with the dial code: Meta wants the country as alpha-2. */
const COUNTRIES: { iso: string; dial: string; label: string }[] = [
  { iso: 'in', dial: '+91', label: 'India (+91)' },
  { iso: 'sg', dial: '+65', label: 'Singapore (+65)' },
  { iso: 'ae', dial: '+971', label: 'UAE (+971)' },
  { iso: 'sa', dial: '+966', label: 'Saudi Arabia (+966)' },
  { iso: 'qa', dial: '+974', label: 'Qatar (+974)' },
  { iso: 'om', dial: '+968', label: 'Oman (+968)' },
  { iso: 'kw', dial: '+965', label: 'Kuwait (+965)' },
  { iso: 'bh', dial: '+973', label: 'Bahrain (+973)' },
  { iso: 'us', dial: '+1', label: 'USA (+1)' },
  { iso: 'ca', dial: '+1', label: 'Canada (+1)' },
  { iso: 'gb', dial: '+44', label: 'UK (+44)' },
  { iso: 'ie', dial: '+353', label: 'Ireland (+353)' },
  { iso: 'au', dial: '+61', label: 'Australia (+61)' },
  { iso: 'nz', dial: '+64', label: 'New Zealand (+64)' },
  { iso: 'my', dial: '+60', label: 'Malaysia (+60)' },
  { iso: 'hk', dial: '+852', label: 'Hong Kong (+852)' },
  { iso: 'de', dial: '+49', label: 'Germany (+49)' },
  { iso: 'za', dial: '+27', label: 'South Africa (+27)' },
];

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  phone: string;
};

export default function CheckoutPage() {
  const [f, setF] = useState<Fields>({
    firstName: '',
    lastName: '',
    email: '',
    country: 'in',
    phone: '',
  });
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const [addons, setAddons] = useState<AddonId[]>([]);
  const toggleAddon = (id: AddonId) =>
    setAddons((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  /* Display only. create-order prices the basket from the ids. */
  const totalRupees = site.feeInr + addonsTotalRupees(addons);
  const totalLabel = inr(totalRupees);

  /* The sticky button shows only while the inline one is off screen, so the
     page never shows two copies of the same CTA at once. */
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* The only Meta event a direct arrival gets. Ref-guarded against StrictMode. */
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current) return;
    arrived.current = true;
    trackBeginCheckout();
    trackAddToCart();
  }, []);

  const v = useMemo(() => {
    const digits = f.phone.replace(/\D/g, '');
    return {
      firstName: f.firstName.trim().length > 1,
      lastName: f.lastName.trim().length > 0,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()),
      /* Subscriber number only, the dial code comes from the picker. */
      phone: f.country === 'in' ? digits.length === 10 : digits.length >= 7 && digits.length <= 12,
    };
  }, [f]);
  const valid = v.firstName && v.lastName && v.email && v.phone;

  const dial = COUNTRIES.find((c) => c.iso === f.country)?.dial ?? '+91';
  const e164 = `${dial}${f.phone}`.replace(/\D/g, '');

  const startPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setFailed('');
    if (!valid || busy) return;
    setBusy(true);

    trackInitiateCheckout({
      email: f.email.trim(),
      phone: e164,
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      country: f.country,
    }, totalRupees);

    try {
      const sdk = await loadRazorpay();
      if (!sdk) throw new Error('sdk');

      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: f.firstName.trim(),
          lastName: f.lastName.trim(),
          email: f.email.trim(),
          phone: e164,
          country: f.country,
          dialCode: dial,
          addons,
          ...collectSignals(),
        }),
      });
      const order = await res.json();

      if (!res.ok || !order?.ok) {
        setBusy(false);
        setFailed(
          order?.reason === 'not-configured'
            ? 'Payments are not switched on yet. Nothing has been charged.'
            : 'We could not start the payment. Please try again.',
        );
        return;
      }

      const rzp = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        /* The REGISTERED name: it is what appears on the card statement. */
        name: LEGAL.entity,
        ...(SQUARE_LOGO ? { image: `${window.location.origin}${asset(SQUARE_LOGO)}` } : {}),
        /* Names the basket the SERVER priced, not the one the browser thinks it ticked. */
        description: order.addons?.length ? `${START_TITLE} + ${ADDONS[0].shortName}` : START_TITLE,
        prefill: {
          name: `${f.firstName.trim()} ${f.lastName.trim()}`.trim(),
          email: f.email.trim(),
          contact: e164,
        },
        theme: { color: readToken('--brand', '#0E6B38') },
        modal: { ondismiss: () => setBusy(false) },
        handler: (r: { razorpay_payment_id: string }) => {
          const paid = Math.round(Number(order.amount) / 100) || site.feeInr;
          window.location.href = `/book-a-call?p=${encodeURIComponent(r.razorpay_payment_id)}&a=${paid}`;
        },
      });
      rzp.open();
    } catch {
      setBusy(false);
      setFailed('We could not start the payment. Please try again.');
    }
  };

  return (
    <div className="sm-pay">
      <nav className="pay-steps" aria-label="Booking progress">
        <span className="pay-step is-on">
          <span className="pay-step-n">1</span>
          Confirm your call
        </span>
        <span className="pay-step-rail" aria-hidden />
        <span className="pay-step">
          <span className="pay-step-n">2</span>
          Pick your time
        </span>
        <span className="pay-step-rail" aria-hidden />
        <span className="pay-step">
          <span className="pay-step-n">3</span>
          Call booked
        </span>
      </nav>

      <section className="pay-body">
        <div className="wrap">
          {OFFER_PENDING && (
            <div className="pay-pending" role="note">
              <b>Pre-launch · not ready to take money</b>
              <p>
                What this {feeLabel} buys (the call, who takes it, how long it runs and whether
                it is refundable) has not been supplied, so placeholders stand where it should
                be described. Fill <code>lib/offer.ts</code> and set <code>OFFER_PENDING</code>{' '}
                to false.
              </p>
            </div>
          )}

          <div className="pay-grid">
            {/* id is load-bearing: the sticky bar submits this form by `form="pay-form"`. */}
            <form id="pay-form" className="pay-card" onSubmit={startPayment} noValidate>
              <p className="pay-eyebrow">YOUR DETAILS</p>
              <p className="pay-hint">Your booking confirmation is sent here.</p>

              <div className="pay-fields">
                <div className="pay-two">
                  <Field
                    label="First name"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={f.firstName}
                    onChange={(x) => setF((s) => ({ ...s, firstName: x }))}
                    bad={touched && !v.firstName}
                  />
                  <Field
                    label="Last name"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={f.lastName}
                    onChange={(x) => setF((s) => ({ ...s, lastName: x }))}
                    bad={touched && !v.lastName}
                  />
                </div>

                <Field
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={f.email}
                  onChange={(x) => setF((s) => ({ ...s, email: x }))}
                  bad={touched && !v.email}
                />

                <label>
                  <span className="f-label">WhatsApp number</span>
                  <div className="pay-phone">
                    <select
                      autoComplete="tel-country-code"
                      aria-label="Country dialling code"
                      value={f.country}
                      onChange={(e) => setF((s) => ({ ...s, country: e.target.value }))}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.iso} value={c.iso}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="98XXX XXXXX"
                      value={f.phone}
                      onChange={(e) => setF((s) => ({ ...s, phone: e.target.value }))}
                      aria-invalid={(touched && !v.phone) || undefined}
                    />
                  </div>
                </label>
              </div>

              {ADDONS.map((a) => {
                const on = addons.includes(a.id);
                return (
                  <div key={a.id} className={on ? 'pay-addon on' : 'pay-addon'}>
                    <span className="pay-addon-flag">
                      <StarIcon size={12} />
                      {a.flag}
                    </span>
                    <span className="pay-addon-kicker">
                      {a.kicker} + {inr(a.rupees)}
                    </span>
                    <span className="pay-addon-title">{a.title}</span>
                    <ul className="pay-addon-list">
                      {a.items.map((it) => (
                        <li key={it.title}>
                          <span className="ck" aria-hidden>
                            <CheckIcon size={10} />
                          </span>
                          <span>
                            <b>{it.title}</b>
                            <span>{it.body}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <label className="pay-addon-toggle">
                      <input type="checkbox" checked={on} onChange={() => toggleAddon(a.id)} />
                      <span>{on ? `Added to your order · ${inr(a.rupees)}` : addonCta(a)}</span>
                    </label>
                  </div>
                );
              })}

              {touched && !valid && (
                <p className="pay-error">Please add your name, a working email and a valid number.</p>
              )}
              {failed && <p className="pay-error">{failed}</p>}

              <p className="pay-belief">
                Book Your Call Only If You Believe You Can Reverse Type 2 Diabetes.
              </p>

              {/* Razorpay's handler is what opens the calendar, so a buyer who
                  closes the tab on "success" is paid with no slot. */}
              <p className="pay-wait">
                <ClockIcon />
                <span>After paying, stay on this page. Your calendar opens within 10 seconds.</span>
              </p>

              <button type="submit" className="pay-cta" disabled={busy} ref={ctaRef}>
                {busy ? <span>Opening payment</span> : <CtaLabel total={totalLabel} />}
                <span className="arrow" aria-hidden>
                  <ArrowRightIcon size={13} />
                </span>
              </button>

              <ul className="pay-points">
                <li>
                  <LockIcon />
                  Secure Razorpay checkout
                </li>
                <li>
                  <CardIcon />
                  UPI, cards, netbanking
                </li>
                <li>
                  <CheckIcon size={12} />
                  Full refund if not accepted
                </li>
              </ul>

              <p className="pay-privacy">
                Your personal data is used to process this payment, to arrange your booking, and
                for the purposes described in our <Link href="/privacy">privacy policy</Link>.
                Your health information is handled under the same policy. See our{' '}
                <Link href="/refund">refund policy</Link>.
              </p>

              <div className="pay-methods">
                <span className="pay-methods-label">100% secure and safe payments</span>
                <PaymentLogos />
              </div>
            </form>

            <div className="pay-sum-col">
              <WhoPanel addons={addons} totalLabel={totalLabel} />
            </div>
          </div>

          <p className="pay-back">
            <Link href="/">Back to the page</Link>
          </p>
        </div>
      </section>

      {/* Phones only, and only while the inline button is off screen. */}
      <div className={`pay-stuck${stuck ? ' is-on' : ''}`} aria-hidden={!stuck}>
        <button
          type="submit"
          form="pay-form"
          className="pay-stuck-go"
          disabled={busy}
          tabIndex={stuck ? 0 : -1}
        >
          {busy ? <span>Opening payment</span> : <CtaLabel total={totalLabel} />}
          <span className="arrow" aria-hidden>
            <ArrowRightIcon size={12} />
          </span>
        </button>
      </div>

      <SiteFooter />
    </div>
  );
}

/* Razorpay's sheet takes a literal hex; reading the token keeps it on-theme. */
function readToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return /^#[0-9a-f]{3,8}$/i.test(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

/** One label for the pay button and the sticky bar; the total is the basket. */
function CtaLabel({ total }: { total: string }) {
  return <span>Pay {total} &amp; Pick My Slot</span>;
}

/**
 * Who the call is with, and what the fee covers. On a phone it sits above the
 * form with the list collapsed; from 1000px it is the sticky right column with
 * the list open and the running total under it.
 */
function WhoPanel({ addons, totalLabel }: { addons: AddonId[]; totalLabel: string }) {
  return (
    <div className="who">
      <header className="who-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="who-photo" src={asset(PHOTO_SRC)} alt="Dinesh Vernekar" width={84} height={84} />
        <div className="who-body">
          <span className="who-eyebrow">Your consultation is with</span>
          <h1 className="who-name">Dinesh Vernekar</h1>
          <p className="who-role">Sports &amp; Clinical Nutritionist · 10+ years</p>
          <p className="who-cred">
            Guided <strong>5,000+</strong> clients with <strong>Type 2 Diabetes</strong>,{' '}
            <strong>excess weight</strong> and <strong>high blood pressure</strong>, across India,
            the USA, UK, Australia and Sweden.
          </p>
        </div>
      </header>

      <Included />

      <div className="who-desk">
        {ADDONS.filter((a) => addons.includes(a.id)).map((a) => (
          <div key={a.id} className="sum-addon">
            <span className="sum-addon-body">
              <b>{a.title}</b>
              <span>{a.kicker}</span>
            </span>
            <span className="sum-lead-price">{inr(a.rupees)}</span>
          </div>
        ))}
        <div className="sum-total">
          <span className="sum-total-label">Total</span>
          <span className="sum-total-fig">{totalLabel}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * <details> hides its children through UA behaviour CSS cannot reliably
 * override, so `open` is driven from a media query: closed on a phone, open
 * and not clickable from 1000px.
 */
function Included() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px)');
    const apply = () => {
      setLocked(mq.matches);
      setOpen(mq.matches);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return (
    <details className={`inc${locked ? ' is-locked' : ''}`} open={open}>
      <summary
        className="inc-sum"
        onClick={(e) => {
          e.preventDefault();
          if (!locked) setOpen((o) => !o);
        }}
      >
        <span>What&rsquo;s included in your {feeLabel} consultation</span>
        <svg
          className="inc-chev"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ol className="inc-list">
        {INCLUDED.map((i) => (
          <li key={i.n}>
            <span className="inc-n">{i.n}</span>
            <span>
              <b>{i.t}</b>
              <span>{i.d}</span>
            </span>
          </li>
        ))}
      </ol>
    </details>
  );
}

function ClockIcon() {
  return (
    <svg
      className="pay-wait-ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function Field({
  label,
  type,
  autoComplete,
  placeholder,
  value,
  onChange,
  bad,
  note,
}: {
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  bad: boolean;
  note?: string;
}) {
  return (
    <label>
      <span className="f-label">{label}</span>
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={bad || undefined}
      />
      {note && <span className="f-note">{note}</span>}
    </label>
  );
}
