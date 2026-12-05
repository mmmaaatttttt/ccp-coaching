import type { NextPage } from "next";
import { useRouter } from "next/router";
import BaseHead from "common/components/base_head";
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

const CHEAT_SHEET_SECTIONS = [
  {
    title: "Anchor yourself first.",
    detail:
      "Breathe, feel your feet on the ground, notice what's alive in you, and offer it compassion."
  },
  {
    title: "Make it playful.",
    detail:
      "Make it a challenge, play dumb, use a silly voice, bring a toy to life, program your robot, and more."
  },
  {
    title: "Share the power.",
    detail:
      "Two “yes” choices, information instead of directives, a job to do, and making them the expert."
  },
  {
    title: "Connect first.",
    detail: "Three yeses, and wanting it more than they do."
  },
  {
    title: "Help them get started.",
    detail: "Work together, and start with the tiniest step."
  },
  {
    title: "Still stuck?",
    detail: "How to pause, reconnect, and try again."
  }
];

const Guides: NextPage = () => {
  const { query } = useRouter();
  const inactiveLink = query.link === "inactive";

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
              {/* Condensed from the cheat sheet's own headings and tool names. */}
              <div className={styles.inside}>
                <h3 className={styles.insideTitle}>What&apos;s inside</h3>
                <ul className={styles.checklist}>
                  {CHEAT_SHEET_SECTIONS.map(({ title, detail }) => (
                    <li key={title}>
                      <CheckIcon />
                      <span>
                        <strong>{title}</strong> {detail}
                      </span>
                    </li>
                  ))}
                </ul>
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
      </section>

      <CoachingCta />
    </>
  );
};

export default Guides;
