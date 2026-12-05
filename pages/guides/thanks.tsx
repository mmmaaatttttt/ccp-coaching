import type { NextPage } from "next";
import Link from "next/link";
import BaseHead from "common/components/base_head";
import Circles from "common/components/circles";
import CoachingCta from "common/components/coaching_cta";
import SlideFade from "common/components/slide_fade";
import styles from "./Thanks.module.css";

// DRAFT copy throughout this page, for Meg's approval.
const Thanks: NextPage = () => (
  <>
    <BaseHead prefix="Thank you" noindex />
    <section className={styles.wrap}>
      <Circles className={styles.rings} size={640} radii={[150, 225, 300]} color="var(--mint-line)" />
      <SlideFade from="bottom" className={`container ${styles.inner}`}>
        <div className={styles.icon} aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="M4 7l8 6 8-6" />
          </svg>
        </div>

        <div className={styles.heading}>
          <p className="eyebrow">Thank you</p>
          <h1 className={styles.h1}>Check your inbox</h1>
          <p className={styles.lead}>
            Your Tricky Moments Cheat Sheet is on its way. It can take a few
            minutes to arrive.
          </p>
        </div>

        <div className={styles.box}>
          <h2 className={styles.h2}>Didn&apos;t get it?</h2>
          <p>
            Check your Promotions or Spam folder. Still nothing? You can{" "}
            <Link href="/guides#cheat-sheet">sign up again</Link> and we&apos;ll
            send it to you.
          </p>
        </div>

        <CoachingCta layout="card" />
      </SlideFade>
    </section>
  </>
);

export default Thanks;
