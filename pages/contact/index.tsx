import type { NextPage } from "next";
import Image from "next/image";
import BaseHead from "common/components/base_head";
import BookingCalendar from "common/components/booking_calendar";
import SlideFade from "common/components/slide_fade";
import contact from "public/images/contact.png";
import styles from "./Contact.module.css";

const Contact: NextPage = () => {
  return (
    <>
      <BaseHead prefix="Contact" />
      <section className={`container ${styles.page}`}>
        <SlideFade from="left" className={styles.heading}>
          <p className="eyebrow">Contact</p>
          <h1 className={styles.h1}>
            Take the next step toward a peaceful family life and schedule a
            discovery call with me today.
          </h1>
        </SlideFade>

        <div className={styles.row}>
          <BookingCalendar className={styles.calendar} />

          <SlideFade from="right" delay={0.25} scroll className={styles.side}>
            <Image
              src={contact}
              alt="Meg with her family"
              sizes="(max-width: 900px) 100vw, 380px"
              className={styles.photo}
            />
          </SlideFade>
        </div>
      </section>
    </>
  );
};

export default Contact;
