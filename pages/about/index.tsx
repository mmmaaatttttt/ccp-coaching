import type { NextPage } from "next";
import Image from "next/image";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import Circles from "common/components/circles";
import SlideFade from "common/components/slide_fade";
import familyImage from "public/images/about-family.jpg";
import about1 from "public/images/about-1.png";
import jaiLogo from "public/images/jai-logo.png";
import styles from "./About.module.css";

const About: NextPage = () => {
  return (
    <>
      <BaseHead prefix="About" />

      <section className={`container ${styles.intro}`}>
        <SlideFade from="left" className={styles.introText}>
          <p className="eyebrow">About</p>
          <h1 className={styles.h1}>Hi, I&apos;m Meg.</h1>
          <p className="lead">
            I was blessed with an incredible little boy in 2015, and another in
            2019. I was so confident in my ability to be a mother. I had seven
            years of experience as a postpartum doula and years of caring for
            children as a nanny. I believed I had this whole parent thing in the
            bag.
          </p>
        </SlideFade>
        <SlideFade from="right" delay={0.25} className={styles.introImage}>
          <Circles
            className={styles.introRings}
            size={520}
            radii={[180, 255]}
            color="var(--mint-line)"
          />
          <Image
            src={familyImage}
            alt="Meg with her family by the water"
            priority
            sizes="(max-width: 600px) 100vw, 460px"
            className={styles.familyImg}
          />
        </SlideFade>
      </section>

      <section className={styles.story}>
        <div className={`container ${styles.storyInner}`}>
          <SlideFade from="left" scroll className={styles.storyImage}>
            <Image
              src={about1}
              alt="Meg hiding under a blanket with her child"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </SlideFade>
          <SlideFade from="bottom" delay={0.25} scroll className={styles.storyText}>
            <p className="eyebrow">My story</p>
            <p className={`display ${styles.storyKicker}`}>
              You can probably see where this is going...
            </p>
            <p>
              I struggled so much to understand and parent my highly sensitive,
              deeply feeling kid. I read every book I could, utilized any
              positive parenting tool I could find! Anything that would help me
              connect with my son and help us to support him through his
              struggles. There is so much great information out there and I have
              learned a lot over the years, but none of it was clicking and
              “working” in our family.
            </p>
            <p>
              At four years old we were still struggling with my son&apos;s
              explosive behavior, lack of regulation, and general anxiety. We
              consulted with therapists and OTs. It was constant small progress
              followed by big regressions.
            </p>
          </SlideFade>
        </div>
      </section>

      <SlideFade from="bottom" scroll>
        <section className={`container ${styles.turn}`}>
          <p className={`display ${styles.turnKicker}`}>
            I felt defeated. Like I was failing him. I kept questioning. Why are
            we still struggling with this? What am I doing wrong? What is wrong
            with my child? With me?
          </p>
          <p>
            I finally utilized the support of a parent coach and through that
            process I was able to connect the dots. To better understand myself,
            because it wasn&apos;t about him, it was about me. It was about what
            I was believing about myself and the stories (based in fear) I was
            telling myself about who my child was and what that said about
            myself as a mother. I was able to make a true shift into trust,
            radical acceptance, unconditional love and conscious connected
            parenting. It has made all the difference in my connection with my
            son and in my belief in myself as a parent. Our home is now rooted
            in a power with paradigm, where everyone&apos;s needs can be met and
            where we feel joy and confidence in our parenting.
          </p>
        </section>
      </SlideFade>

      <section className={styles.pull}>
        <Circles
          className={styles.pullRings}
          size={640}
          radii={[140, 210, 280]}
          opacity={0.16}
        />
        <SlideFade from="bottom" scroll className={`container ${styles.pullInner}`}>
          <blockquote className={styles.pullQuote}>
            “It wasn&apos;t about him, it was about me.”
          </blockquote>
        </SlideFade>
      </section>

      <section className={`container ${styles.why}`}>
        <SlideFade from="bottom" scroll>
          <div className={styles.whyPanel}>
            <Image
              src={jaiLogo}
              alt="Jai Institute for Parenting certified parent coach badge"
              sizes="200px"
              className={styles.badge}
            />
            <div className={styles.whyText}>
              <p className="eyebrow eyebrow-peach">Why I do this</p>
              <p>
                This process was so inspiring to me that it became my passion to
                help other parents in this way. Now as a certified parent coach
                with the Jai Institute I&apos;m seeing firsthand the impact that
                this work has, and I want to share that with as many parents as
                possible. It&apos;s had such an incredible impact on my
                family&apos;s life, the lives of my children and the clients I
                see. I believe every parent and child deserves to experience
                this kind of connection and harmony in their lives.
              </p>
            </div>
          </div>
        </SlideFade>
      </section>

      <div className={`container ${styles.ctas}`}>
        <Button href="/contact">Book a free discovery call</Button>
        <Button href="/coaching" variant="outline">
          Learn more about the program
        </Button>
      </div>
    </>
  );
};

export default About;
