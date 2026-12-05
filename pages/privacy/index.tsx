import type { NextPage } from "next";
import BaseHead from "common/components/base_head";
import styles from "./Privacy.module.css";

// DRAFT for Meg's approval.
const contactEmail = <a href="mailto:meg@ccpcoaching.com">meg@ccpcoaching.com</a>;

const Privacy: NextPage = () => (
  <>
    <BaseHead
      prefix="Privacy policy"
      description="How Conscious Connected Parenting collects and uses your information."
    />
    <article className={`container ${styles.page}`}>
      <header className={styles.heading}>
        <p className="eyebrow">Privacy</p>
        <h1 className={styles.h1}>Privacy policy</h1>
        <p className={styles.updated}>Last updated December 2026</p>
      </header>

      <section className={styles.section}>
        <h2>Who I am</h2>
        <p>
          I&apos;m Meg Lane, and this is the website for Conscious Connected
          Parenting, my parent coaching practice. If you have any questions
          about your information, email me at {contactEmail}.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What I collect and why</h2>
        <h3>When you sign up for a free guide</h3>
        <p>
          I ask for your first name and email address. I use them to send you
          the guide and occasional emails from me. Your details are stored with
          Resend, the service I use to send email.
        </p>
        <h3>When you book a call</h3>
        <p>
          Bookings are handled by Calendly, which collects what you enter on the
          booking form so I can meet with you. Booking a call does not add you
          to the mailing list.
        </p>
        <h3>When you visit the site</h3>
        <p>
          The site is hosted by Netlify, which keeps standard server logs (such
          as IP address and browser type) to run and protect the site. I
          don&apos;t use advertising trackers. The Calendly booking calendar on
          the Contact page may set its own cookies.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What I don&apos;t do</h2>
        <p>I never sell or rent your information.</p>
      </section>

      <section className={styles.section}>
        <h2>Your choices</h2>
        <p>
          Every email includes an unsubscribe link. To see, correct or delete
          the information I hold about you, email me at {contactEmail}.
        </p>
      </section>

      <section className={styles.section}>
        <h2>The services I use</h2>
        <ul>
          <li>
            Resend: <a href="https://resend.com/legal/privacy-policy">privacy policy</a>
          </li>
          <li>
            Calendly:{" "}
            <a href="https://calendly.com/legal/privacy-notice">privacy notice</a>
          </li>
          <li>
            Netlify: <a href="https://www.netlify.com/privacy/">privacy policy</a>
          </li>
        </ul>
      </section>
    </article>
  </>
);

export default Privacy;
