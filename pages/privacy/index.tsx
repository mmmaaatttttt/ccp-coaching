import type { NextPage } from "next";
import BaseHead from "common/components/base_head";
import styles from "./Privacy.module.css";

// DRAFT for Meg's approval. [CONTACT EMAIL] must be filled in before merging.
const CONTACT_EMAIL = "[CONTACT EMAIL]";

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
        <h2>Who we are</h2>
        <p>
          This website belongs to Conscious Connected Parenting, Meg Lane&apos;s
          parent coaching practice. If you have any questions about your
          information, email {CONTACT_EMAIL}.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What we collect and why</h2>
        <h3>When you sign up for a free guide</h3>
        <p>
          We ask for your first name and email address. We use them to send you
          the guide and occasional emails from Meg. Your details are stored with
          Mailchimp, the service we use to send email.
        </p>
        <h3>When you book a call</h3>
        <p>
          Bookings are handled by Calendly, which collects what you enter on the
          booking form so Meg can meet with you. Booking a call does not add you
          to the mailing list.
        </p>
        <h3>When you visit the site</h3>
        <p>
          The site is hosted by Netlify, which keeps standard server logs (such
          as IP address and browser type) to run and protect the site. We
          don&apos;t use advertising trackers. The Calendly booking calendar on
          the Contact page may set its own cookies.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What we don&apos;t do</h2>
        <p>We never sell or rent your information.</p>
      </section>

      <section className={styles.section}>
        <h2>Your choices</h2>
        <p>
          Every email includes an unsubscribe link. To see, correct or delete
          the information we hold about you, email {CONTACT_EMAIL}.
        </p>
      </section>

      <section className={styles.section}>
        <h2>The services we use</h2>
        <ul>
          <li>
            Mailchimp:{" "}
            <a href="https://www.intuit.com/privacy/statement/">privacy statement</a>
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
