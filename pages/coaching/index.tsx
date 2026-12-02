import type { NextPage } from "next";
import Image from "next/image";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import Circles from "common/components/circles";
import { QuoteMark } from "common/components/quote_card";
import SlideFade from "common/components/slide_fade";
import coaching from "public/images/coaching.png";
import styles from "./Coaching.module.css";

const steps = [
  {
    title: "Free discovery call",
    text: "Schedule a discovery call today so that we can determine what your needs are and how I can best support you!"
  },
  {
    title: "12 weeks of private coaching",
    text: "12 weeks of weekly one hour coaching at a time convenient to you, with guidance through the Ultimate Parenting Success Course."
  },
  {
    title: "Ongoing support",
    text: "After the program is completed I offer discounted a la carte coaching packages."
  }
];

const Coaching: NextPage = () => {
  return (
    <>
      <BaseHead prefix="Coaching" />

      <section className={`container ${styles.intro}`}>
        <SlideFade from="left" className={styles.introText}>
          <p className="eyebrow">Coaching</p>
          <h1 className={styles.h1}>The Ultimate Parenting Success Course</h1>
          <p className={styles.introLead}>
            The Ultimate Parenting Success Course is about you making profound
            shifts in your parenting and family relationships. Rooted in
            connection, as well as brain, nervous system, and attachment
            science, this program supports you to become the parent you long to
            be. It provides a deep, transformational experience for you as a
            parent first, as you let go of your residual feelings and
            unconscious belief patterns left over from your own childhood and
            the way you were parented.
          </p>
        </SlideFade>
        <SlideFade from="right" delay={0.25} className={styles.introImage}>
          <Circles
            className={styles.introRings}
            size={420}
            radii={[140, 205]}
            color="var(--mint-line)"
          />
          <Image
            src={coaching}
            alt="Meg and family in the park"
            priority
            sizes="320px"
            className={styles.arch}
          />
        </SlideFade>
      </section>

      <section className={styles.how}>
        <div className={`container ${styles.howInner}`}>
          <h2 className={`center ${styles.h2}`}>How it works</h2>
          <ol className={styles.steps}>
            {steps.map(({ title, text }, i) => (
              <li key={title} className={styles.step}>
                <SlideFade from="bottom" delay={i * 0.15} scroll className={styles.stepInner}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.stepTitle}>{title}</h3>
                  <p>{text}</p>
                </SlideFade>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SlideFade from="bottom" scroll amount={0.15}>
        <section className={`container ${styles.inside}`}>
          <div className={styles.insideText}>
            <p className="eyebrow">Inside the course</p>
            <p>
              Since the unconscious mind accounts for over 90% of our behavior,
              you will see a change almost immediately, even before you receive
              any parenting tools.
            </p>
            <p>
              Within the course, you are able to quickly release the old
              unconscious belief patterns and replace them with your own
              empowering beliefs &ndash; the ones that will truly support your
              best parenting.
            </p>
            <p>
              Instead, we work together with your new parenting tools to develop
              a deep connection with your child, so that you both have simple,
              effective communication, and an awareness of family values. Your
              family will be able to easily move through conflicts within the
              home. You will nurture a deep connection that allows your child to
              feel safe to communicate with you.
            </p>
          </div>
          <div className={styles.insideNote}>
            <p className={`display ${styles.insideNoteText}`}>
              What you&apos;ll experience in your Ultimate Parenting Success
              Course is that there is no need for time-outs, consequences or
              punishments as a means to discipline your child.
            </p>
          </div>
        </section>
      </SlideFade>

      <SlideFade from="bottom" scroll amount={0.15}>
        <section className={`container ${styles.after}`}>
          <p className="eyebrow center">After the course</p>
          <div className={styles.afterRow}>
            <div className={styles.afterCard}>
              <p>
                With my support, after this course you can raise respectful,
                polite and thoughtful children who are self-confident,
                responsible and happy. You won&apos;t have to resort to yelling,
                punishing, or threatening. Or turning a blind eye to challenging
                behavior.
              </p>
            </div>
            <div className={styles.afterCard}>
              <p>
                When you access the parenting tools in your Ultimate Parenting
                Success Course, you&apos;ll notice a decrease in your
                frustration level, less conflict in the home, a difference in
                your child&apos;s behavior. Most importantly, you&apos;ll
                discover a deep sense of calm and connection, with the peace of
                mind that comes when you know you are doing your very best as a
                parent.
              </p>
            </div>
          </div>
        </section>
      </SlideFade>

      <section className={styles.quoteBand}>
        <Circles
          className={styles.quoteRings}
          size={640}
          radii={[140, 210, 280]}
          opacity={0.16}
        />
        <SlideFade from="bottom" scroll className={`container ${styles.quoteInner}`}>
          <figure className={styles.quoteFigure}>
            <QuoteMark />
            <blockquote className={styles.quote}>
              Our children pay a heavy price when we lack consciousness.
              Overindulged, over-medicated, and over-labeled, many of them are
              unhappy. This is because, coming from unconsciousness ourselves,
              we bequeath to them our own unresolved needs, unmet expectations,
              and frustrated dreams. Despite our best intentions, we enslave
              them to the emotional inheritance we received from our parents,
              binding them to the debilitating legacy of ancestors past. The
              nature of unconsciousness is such that, until it&apos;s
              metabolized, it will seep through generation after generation.
              Only through awareness can the cycle of pain that swirls in
              families end.
            </blockquote>
            <figcaption className={styles.quoteName}>Shefali Tsabary</figcaption>
          </figure>
        </SlideFade>
      </section>

      <div className={`container ${styles.ctas}`}>
        <Button href="/contact" size="lg">
          Book a free discovery call
        </Button>
      </div>
    </>
  );
};

export default Coaching;
