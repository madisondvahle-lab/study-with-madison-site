import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/app/brand-logo";
import "./beta.css";

const portalSignIn = "https://madisondvahle-lab.github.io/nclex-success-center/student-login.html";

const checkoutUrl = "https://buy.stripe.com/6oU4gAdkm2QB6d0czpao80s";
const checkoutEnabled = true;
const seatCap = 75;

export const metadata: Metadata = {
  title: "NCLEX Success Center Beta Pass | Study With Madison",
  description:
    "Get 60 days of NCLEX question-bank practice and CAT-style assessments with the founding beta pass from Study With Madison.",
  alternates: { canonical: "/beta" },
  openGraph: {
    title: "NCLEX Success Center Beta Pass | Study With Madison",
    description:
      "A focused place to practice NCLEX questions, review your performance, and plan what to study next.",
    url: "https://studywithmadison.com/beta",
    type: "website",
  },
};

const included = [
  {
    title: "700+ active NCLEX questions",
    text: "Practice across nursing content areas with questions built for application and clinical judgment.",
  },
  {
    title: "QBank practice and CAT-style exams",
    text: "Choose focused practice or use the CAT-style assessments available during the beta.",
  },
  {
    title: "Performance feedback",
    text: "Review your score, difficulty rating, and study targets to help guide your next study session.",
  },
];

export default function BetaPage() {
  return (
    <main className="beta-page">
      <nav className="nav beta-nav" aria-label="Primary navigation">
        <BrandLogo href="/" />
        <div className="beta-nav-links">
          <Link href="/#about">About Madison</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <a className="button button-small" href={portalSignIn}>Already a student? Sign in</a>
      </nav>

      <section className="beta-hero">
        <div className="beta-hero-copy">
          <p className="eyebrow">Founding beta · NCLEX Success Center</p>
          <h1>Practice with a plan for what to work on <em>next.</em></h1>
          <p className="beta-lede">
            Build a steadier NCLEX study routine with question-bank practice, CAT-style assessments,
            and clear performance feedback in one place.
          </p>
          <div className="beta-hero-actions">
            <a className="button" href="#what-you-get">See what&apos;s included <span>↓</span></a>
            <a className="text-link" href="mailto:support@studywithmadison.com">Questions? Email Madison</a>
          </div>
          <p className="beta-existing">Already have an account? <a href={portalSignIn}>Sign in to the student portal <span aria-hidden="true">→</span></a></p>
        </div>

        <aside className="beta-offer" aria-label="Beta pass details">
          <p className="beta-offer-label">Founding beta pass</p>
          <p className="beta-price"><span>$</span>39 <small>one time</small></p>
          <div className="beta-offer-rule" />
          <p className="beta-duration"><strong>60 days</strong> of access from purchase</p>
          <p className="beta-seats">Limited to <strong>{seatCap} seats</strong> for the founding beta.</p>
          <p className="beta-offer-copy">A discounted first release for students who want to help shape the study experience.</p>
          {checkoutEnabled ? (
            <a className="button beta-checkout-button" href={checkoutUrl} rel="noopener">
              Get the beta pass
            </a>
          ) : (
            <button className="button beta-disabled-button" type="button" disabled aria-disabled="true">
              Enrollment opening soon
            </button>
          )}
          {checkoutEnabled ? (
            <p className="beta-checkout-note">Secure checkout through Stripe. Use the email address you want associated with your portal account. After purchase, watch your email for access instructions.</p>
          ) : (
            <p className="beta-checkout-note">Checkout is not open yet. Your card will not be charged from this page.</p>
          )}
          <p className="beta-checkout-note">One-time payment. No automatic renewal. A full refund is available on request within 7 days of purchase if you have completed no more than one total activity (QBank practice sessions and CAT exams combined). See the <Link href="/terms-of-service">Terms of Service</Link> for details.</p>
        </aside>
      </section>

      <section className="beta-includes" id="what-you-get" aria-labelledby="beta-includes-title">
        <div className="beta-section-heading">
          <p className="eyebrow">What you get</p>
          <h2 id="beta-includes-title">A focused place to <em>practice.</em></h2>
          <p>The beta pass is self-guided question practice and performance review. It does not include private tutoring, one-on-one coaching, or live classes.</p>
        </div>
        <div className="beta-feature-grid">
          {included.map((item, index) => (
            <article className="beta-feature" key={item.title}>
              <span className="beta-feature-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="beta-benchmark" aria-labelledby="beta-benchmark-title">
        <div>
          <p className="eyebrow">Use the numbers as direction</p>
          <h2 id="beta-benchmark-title">A study benchmark, not a <em>promise.</em></h2>
        </div>
        <div className="beta-benchmark-copy">
          <p>
            Score and difficulty targets can help you notice patterns and decide where to focus.
            They are study benchmarks, not an NCLEX pass prediction or a guarantee of an exam result.
          </p>
          <p>
            This is an early release. Features and study targets may change as the question bank and
            student experience continue to develop.
          </p>
        </div>
      </section>

      <section className="beta-bottom-cta">
        <p className="eyebrow">Preparing for your next step</p>
        <h2>Make your practice time <em>count.</em></h2>
        <p>Get 60 days of NCLEX practice for a one-time payment of $39. No subscription or automatic renewal.</p>
        {checkoutEnabled && (
          <a className="button beta-checkout-button" href={checkoutUrl} rel="noopener">Get the beta pass</a>
        )}
        <a className="text-link" href="mailto:support@studywithmadison.com">Ask a question about the beta <span>→</span></a>
      </section>

      <footer className="beta-footer">
        <BrandLogo href="/" />
        <p>Study With Madison RN · Nursing education and NCLEX preparation</p>
        <div>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-service">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </main>
  );
}
