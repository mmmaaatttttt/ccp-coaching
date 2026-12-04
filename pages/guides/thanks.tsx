import { useMemo, useSyncExternalStore } from "react";
import type { NextPage } from "next";
import Link from "next/link";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import Circles from "common/components/circles";
import CoachingCta from "common/components/coaching_cta";
import { SIGNUP_KEY, type SignupResult } from "common/components/guide_signup";
import SlideFade from "common/components/slide_fade";
import styles from "./Thanks.module.css";

// The signup result the form saved for this tab. Read through
// useSyncExternalStore so the static build (no sessionStorage) renders null.
const noSubscribe = () => () => {};
const readRaw = () => {
  try {
    return sessionStorage.getItem(SIGNUP_KEY);
  } catch {
    return null;
  }
};

const parseSignup = (raw: string | null): SignupResult | null => {
  try {
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data.id === "string" && data.id ? data : null;
  } catch {
    return null;
  }
};

// DRAFT copy throughout this page, for Meg's approval.
const Thanks: NextPage = () => {
  const raw = useSyncExternalStore(noSubscribe, readRaw, () => null);
  const signup = useMemo(() => parseSignup(raw), [raw]);

  const pending = signup?.status === "pending";
  const downloadHref = signup ? `/api/cheat-sheet?id=${encodeURIComponent(signup.id)}` : null;

  return (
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
            {pending ? (
              <>
                <h1 className={styles.h1}>One more step: confirm your email</h1>
                <p className={styles.lead}>
                  It looks like you unsubscribed from Meg&apos;s emails in the
                  past, so we&apos;ve sent you a quick confirmation email. Click
                  the button in it, and the cheat sheet is yours.
                </p>
              </>
            ) : (
              <>
                <h1 className={styles.h1}>Check your inbox</h1>
                <p className={styles.lead}>
                  Your Tricky Moments Cheat Sheet is on its way. It can take a
                  few minutes to arrive.
                </p>
              </>
            )}
          </div>

          <div className={styles.box}>
            <h2 className={styles.h2}>Didn&apos;t get it?</h2>
            {downloadHref ? (
              <>
                <p>
                  {pending
                    ? "Once you've confirmed, you can also download it here."
                    : "Check your Promotions or Spam folder. Or skip the wait and download it here."}
                </p>
                <div>
                  <Button href={downloadHref} native variant="outline">
                    Download the cheat sheet (PDF)
                  </Button>
                </div>
              </>
            ) : (
              <p>
                Check your Promotions or Spam folder. Still nothing? You can{" "}
                <Link href="/guides#cheat-sheet">sign up again</Link> and
                we&apos;ll send it to you.
              </p>
            )}
          </div>

          <CoachingCta layout="card" />
        </SlideFade>
      </section>
    </>
  );
};

export default Thanks;
