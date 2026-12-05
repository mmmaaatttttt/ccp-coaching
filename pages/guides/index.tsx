import type { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { littleHandsBuyUrl } from "common/lib/little-hands";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import CoachingCta from "common/components/coaching_cta";
import GuideSignup from "common/components/guide_signup";
import SlideFade from "common/components/slide_fade";
import styles from "./Guides.module.css";

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className={styles.check}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M7.5 12.5l3 3 6-6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Build-time, so changing the link needs a redeploy. Deploy previews can point
// at a test-mode link through Netlify's per-context env vars.
const LITTLE_HANDS_URL = process.env.NEXT_PUBLIC_LITTLE_HANDS_URL;

const LITTLE_HANDS_SECTIONS = [
  "Choices that actually feel like choices",
  "Real responsibilities",
  "Set up the space for independence",
  "Creative and playful ideas",
  "Let them lead",
  "Real tools and real skills",
  "Their voice, their body",
  "Creative projects and play",
  "A few gentle reminders"
];

const Guides: NextPage = () => {
  const { query } = useRouter();
  const inactiveLink = query.link === "inactive";
  const inactivePurchase = query.purchase === "inactive";
  const [optIn, setOptIn] = useState(false);

  return (
    <>
      {/* DRAFT copy: description, heading and intro line await Meg's approval. */}
      <BaseHead
        prefix="Guides"
        description="Free and low-cost printable guides from parent coach Meg Lane, including the Tricky Moments Cheat Sheet."
      />

      <section className={`container ${styles.intro}`}>
        <SlideFade from="left" className={styles.introText}>
          <p className="eyebrow">Guides</p>
          <h1 className={styles.h1}>Guides for everyday parenting moments</h1>
          <p className={styles.lead}>
            Printable tools from Meg that you can start using at home today.
          </p>
        </SlideFade>
      </section>

      <section className={`container ${styles.cards}`}>
        <SlideFade from="bottom" delay={0.15}>
          <article id="cheat-sheet" className={styles.card}>
            <div className={styles.about}>
              <div className={styles.summary}>
                {/* A sketch of the page's layout, so none of its content is published. */}
                <div className={styles.thumb} aria-hidden="true">
                  <div className={styles.thumbHeader}>
                    <span>Tricky Moments Cheat Sheet</span>
                    <i />
                  </div>
                  <div className={styles.thumbBand} />
                  <div className={styles.thumbCols}>
                    <div>
                      <i className={styles.thumbBox} style={{ flex: 3 }} />
                      <i className={styles.thumbTeal} style={{ flex: 2 }} />
                    </div>
                    <div>
                      <i className={styles.thumbBox} />
                      <i className={styles.thumbBox} />
                      <i className={styles.thumbBox} />
                    </div>
                  </div>
                </div>
                <div className={styles.summaryText}>
                  <span className={styles.badge}>Free</span>
                  <h2 className={styles.title}>Tricky Moments Cheat Sheet</h2>
                  <p className={styles.subtitle}>
                    For when your child is resisting, refusing, or digging in.
                  </p>
                  <p className={styles.meta}>One page · PDF</p>
                </div>
              </div>
            </div>

            <div className={styles.signup}>
              {inactiveLink && (
                // DRAFT copy
                <p className={styles.notice} role="status">
                  That download link is only for current subscribers. Sign up
                  below to get a fresh one.
                </p>
              )}
              <GuideSignup />
            </div>
          </article>
        </SlideFade>

        <SlideFade from="bottom" delay={0.15}>
          <article id="little-hands" className={styles.card}>
            <div className={styles.about}>
              <div className={styles.summary}>
                <div className={styles.thumb} aria-hidden="true">
                  <div className={styles.thumbHeader}>
                    <span>Little Hands, Big Say</span>
                    <i />
                  </div>
                  <div className={styles.thumbBand} />
                  <div className={styles.thumbCols}>
                    <div>
                      <i className={styles.thumbBox} />
                      <i className={styles.thumbPeach} />
                    </div>
                    <div>
                      <i className={styles.thumbTeal} />
                      <i className={styles.thumbBox} />
                    </div>
                  </div>
                </div>
                <div className={styles.summaryText}>
                  <span className={styles.badge}>$10</span>
                  <h2 className={styles.title}>Little Hands, Big Say</h2>
                  <p className={styles.subtitle}>
                    Everyday ways to support agency and autonomy in children
                    ages 6 and under.
                  </p>
                  <p className={styles.meta}>7 pages · PDF</p>
                </div>
              </div>
              <div className={styles.inside}>
                <h3 className={styles.insideTitle}>What&apos;s inside</h3>
                <ul className={styles.checklist}>
                  {LITTLE_HANDS_SECTIONS.map(title => (
                    <li key={title}>
                      <CheckIcon />
                      <span>{title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.signup}>
              {inactivePurchase && (
                // DRAFT copy
                <p className={styles.notice} role="status">
                  That download link didn&apos;t work. If you bought the guide,
                  email meg@ccpcoaching.com and I&apos;ll sort it out.
                </p>
              )}
              {/* DRAFT copy in this panel, for Meg's approval. */}
              <div className={styles.buy}>
                <p className={styles.price}>
                  $10 <span>one-time purchase</span>
                </p>
                <label className={styles.optIn}>
                  <input
                    type="checkbox"
                    checked={optIn}
                    onChange={evt => setOptIn(evt.target.checked)}
                  />
                  <span>
                    Also send me occasional notes from Meg. Unsubscribe anytime.{" "}
                    <Link href="/privacy">Privacy policy</Link>
                  </span>
                </label>
                {LITTLE_HANDS_URL ? (
                  <Button
                    href={littleHandsBuyUrl(LITTLE_HANDS_URL, optIn)}
                    size="lg"
                    className={styles.buyButton}
                  >
                    Buy the guide
                  </Button>
                ) : (
                  <Button size="lg" className={styles.buyButton} disabled>
                    Coming soon
                  </Button>
                )}
                <p className={styles.consent}>
                  Secure checkout through Stripe. Your download link arrives by
                  email, and your receipt will say &ldquo;Sold through
                  Link&rdquo;.
                </p>
              </div>
            </div>
          </article>
        </SlideFade>
      </section>

      <CoachingCta />
    </>
  );
};

export default Guides;
