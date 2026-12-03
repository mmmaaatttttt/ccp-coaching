import type { NextPage } from "next";
import Image from "next/image";
import { CloudSun, Sun, Sunrise } from "react-bootstrap-icons";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import Circles from "common/components/circles";
import QuoteCard from "common/components/quote_card";
import SlideFade from "common/components/slide_fade";
import headerImage from "public/images/pexels-header.jpg";
import megImage from "public/images/about-2.png";
import styles from "./Home.module.css";

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className={styles.check}>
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

const privateCoaching = [
  "12 weeks of weekly one hour coaching at a time convenient to you",
  "Guidance through the Ultimate Parenting Success Course",
  "Strategies and tools customized for your family",
  "Develop an understanding of the patterns at play that are keeping you from being the parent you want to be"
];

const changes = [
  {
    title: "Find More",
    Icon: Sunrise,
    items: [
      "Cooperation and connection",
      "Ease, peace, and teamwork",
      "Confidence and empowerment",
      "Joy!"
    ]
  },
  {
    title: "Eliminate",
    Icon: CloudSun,
    items: [
      "Yelling, shaming, and fear-based tactics",
      "Power struggles",
      "Cycles of reactionary behavior and guilt",
      "Patterns and beliefs that may be keeping you from authentically connecting with your child"
    ]
  },
  {
    title: "You CAN",
    Icon: Sun,
    items: [
      "Solve everyday problems with effective strategies that don't rely on punishments or rewards",
      "Meet both you and your childrens' needs",
      "Show up with more patience, presence, and compassion"
    ]
  }
];

const Home: NextPage = () => {
  return (
    <>
      <BaseHead prefix="Home" />

      <section className={styles.hero}>
        <Circles
          className={styles.heroRingsRight}
          size={760}
          radii={[140, 210, 280, 350]}
          opacity={0.16}
        />
        <Circles
          className={styles.heroRingsLeft}
          size={420}
          radii={[120, 190]}
          opacity={0.14}
        />
        <div className={`container ${styles.heroInner}`}>
          <SlideFade from="left" className={styles.heroText}>
            <p className={`eyebrow ${styles.heroEyebrow}`}>
              Parent coaching with Meg Lane
            </p>
            <h1 className={styles.heroTitle}>
              Find joy in parenting, through connection rooted in security and
              unconditional love
            </h1>
            <p className={styles.heroLead}>
              Virtual 1:1 coaching for parents who want to break old patterns
              and build real connection and ease with their kids.
            </p>
            <div>
              <Button href="/contact" variant="peach" size="lg">
                Book a free discovery call
              </Button>
            </div>
          </SlideFade>
          <SlideFade from="right" delay={0.2} className={styles.heroImage}>
            <Image
              src={headerImage}
              alt="Man and child in the mountains"
              priority
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </SlideFade>
        </div>
      </section>

      <SlideFade from="bottom" duration={1} amount={0.1} scroll>
        <section className={`container ${styles.intro}`}>
          <div className={styles.introText}>
            <p className="eyebrow">Sound familiar?</p>
            <h2 className={styles.h2}>
              Do you find yourself being regularly triggered by your children?
            </h2>
            <p>
              Do you react out of anger and later feel full of guilt and
              remorse? Are you longing to change this pattern but are not sure
              how?
            </p>
            <p>
              I am here to help you connect with the <em>why</em> behind your
              triggers, so that you are able to make sense of the patterns at
              play and create new, conscious ways of responding to and
              experiencing parenting.
            </p>
            <div className={styles.mintNote}>
              <p>
                Conscious Connected Parenting is about an intention and
                commitment to parent your children with confidence, security,
                and unconditional love, rooted in science and developmental
                understanding.
              </p>
              <p className={styles.mintNoteKicker}>
                It&apos;s about progress, not perfection!
              </p>
            </div>
            <div>
              <Button href="/about" variant="outline">
                Learn more about Meg
              </Button>
            </div>
          </div>
          <div className={styles.introImage}>
            <Circles
              className={styles.introRings}
              size={420}
              radii={[140, 205]}
              color="var(--mint-line)"
            />
            <Image
              src={megImage}
              alt="Meg sitting on the ground with her child"
              sizes="340px"
              className={styles.arch}
            />
          </div>
        </section>
      </SlideFade>

      <section className={styles.programs}>
        <SlideFade from="right" duration={1} amount={0.25} scroll>
          <div className={`container ${styles.programsInner}`}>
            <p className="eyebrow center">How we work together</p>
            <div className={styles.programsRow}>
              <article className={styles.programCard}>
                <h2 className={styles.programTitle}>Private Coaching</h2>
                <ul className={styles.checklist}>
                  {privateCoaching.map(item => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <div className={styles.programAside}>
                <p className={`display ${styles.programAsideText}`}>
                  I can work with you to determine the best package for support
                  based on your family&apos;s needs.
                </p>
                <div>
                  <Button href="/coaching">Learn more about the program</Button>
                </div>
              </div>
            </div>
          </div>
        </SlideFade>
      </section>

      <SlideFade from="left" duration={1} amount={0.25} scroll>
        <section className={`container ${styles.quotes}`}>
          <p className="eyebrow center">What parents say</p>
          <div className={styles.quotesRow}>
            <QuoteCard name="Matt" emphasis>
              Meg leads with empathy, and is able to listen to my parenting
              struggles without judgment. She has great insight, and is able to
              create a space where I felt comfortable discussing challenging
              topics. In short, Meg is an incredible coach!
            </QuoteCard>
            <QuoteCard name="Lindy" emphasis>
              Meg is such a wonderful and thoughtful parenting coach. She helped
              me discover things in myself I never knew and it has helped my
              parenting in so many ways. I can&apos;t recommend her enough!
            </QuoteCard>
          </div>
          <div className="center">
            <Button href="/endorsements" variant="outline">
              Read more endorsements
            </Button>
          </div>
        </section>
      </SlideFade>

      <section className={`container ${styles.changesWrap}`}>
        <SlideFade from="bottom" duration={1} amount={0.15} scroll>
          <div className={styles.changes}>
            <p className="eyebrow center">What changes</p>
            <div className={styles.changesRow}>
              {changes.map(({ title, Icon, items }) => (
                <div key={title} className={styles.changeCard}>
                  <Icon width={40} height={40} aria-hidden="true" className={styles.changeIcon} />
                  <h3 className={styles.changeTitle}>{title}</h3>
                  <ul className={styles.changeList}>
                    {items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="center">
              <Button href="/contact">Book a free discovery call</Button>
            </div>
          </div>
        </SlideFade>
      </section>
    </>
  );
};

export default Home;
