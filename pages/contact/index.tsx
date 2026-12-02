import type { NextPage } from "next";
import Image from "next/image";
import { InlineWidget } from "react-calendly";
import BaseHead from "common/components/base_head";
import Socials from "common/components/socials";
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
          <div className={styles.calendar}>
            <InlineWidget
              url="https://calendly.com/ccpcoachmeg/30min"
              styles={{ height: "720px", minWidth: "280px" }}
              pageSettings={{ primaryColor: "157a66", textColor: "23302c" }}
            />
          </div>

          <SlideFade from="right" delay={0.25} scroll className={styles.side}>
            <Image
              src={contact}
              alt="Meg with her family"
              sizes="(max-width: 900px) 100vw, 380px"
              className={styles.photo}
            />
            <div className={styles.follow}>
              <p className="eyebrow">Follow along</p>
              <Socials />
            </div>
          </SlideFade>
        </div>
      </section>
    </>
  );
};

export default Contact;
