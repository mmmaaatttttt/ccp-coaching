import type { NextPage } from "next";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import Circles from "common/components/circles";
import QuoteCard, { QuoteMark } from "common/components/quote_card";
import SlideFade from "common/components/slide_fade";
import styles from "./Endorsements.module.css";

const Endorsements: NextPage = () => {
  return (
    <>
      <BaseHead prefix="Endorsements" />
      <section className={`container ${styles.page}`}>
        <SlideFade from="left" className={styles.heading}>
          <p className="eyebrow">Endorsements</p>
          <h1 className={styles.h1}>What clients are saying...</h1>
        </SlideFade>

        <SlideFade from="bottom" delay={0.2}>
          <figure className={styles.featured}>
            <Circles
              className={styles.featuredRings}
              size={520}
              radii={[120, 190, 260]}
              opacity={0.16}
            />
            <QuoteMark />
            <blockquote className={styles.featuredQuote}>
              Working with Megan was one of the most important decisions my
              partner and I made after we became parents. She holds space for
              the most vulnerable moments on your journey, is never judgemental
              and provides the tools and practices to make parenting joyful. Her
              approach is empowering and life-changing. I&apos;m thankful for
              what she does.
            </blockquote>
            <figcaption className={styles.featuredName}>Tarra</figcaption>
          </figure>
        </SlideFade>

        <div className={styles.grid}>
          <SlideFade from="left" scroll className={styles.cell}>
            <QuoteCard name="Christina">
              Working with Meg has helped me immensely on my parenting journey.
              The combination of the Parent Success Course and Meg&apos;s
              thoughtful coaching helped me practice new parenting habits in my
              day to day life for a more peaceful relationship with my children.
              Going through this process, I learned about my own parenting and
              sensory triggers as well as how to more respectfully and
              non-judgmentally respond to my children&apos;s big feelings.
            </QuoteCard>
          </SlideFade>
          <SlideFade from="right" delay={0.15} scroll className={styles.cell}>
            <QuoteCard name="Emily">
              Taking this course with Meg has changed the way I see my children
              and more importantly, how I understand my own behavior in response
              to them. She has helped me to be softer, more gentle and to lead
              with connection instead of yelling and making threats. I now have a
              better understanding of why I react in certain ways to my kids and
              have learned how to work through that in order to prioritize
              connection with them above all else. I am more like the parent I
              want to be thanks to Meg and I highly encourage anyone seeking
              parenting support to take this course.
            </QuoteCard>
          </SlideFade>
          <SlideFade from="left" scroll className={styles.cell}>
            <QuoteCard name="Matt" tone="mint">
              Meg leads with empathy, and is able to listen to my parenting
              struggles without judgment. She has great insight, and is able to
              create a space where I felt comfortable discussing challenging
              topics. In short, Meg is an incredible coach!
            </QuoteCard>
          </SlideFade>
          <SlideFade from="right" delay={0.15} scroll className={styles.cell}>
            <QuoteCard name="Lindy" tone="mint">
              Meg is such a wonderful and thoughtful parenting coach. She helped
              me discover things in myself I never knew and it has helped my
              parenting in so many ways. I can&apos;t recommend her enough!
            </QuoteCard>
          </SlideFade>
        </div>

        <div className={styles.cta}>
          <Button href="/contact" size="lg">
            Book a free discovery call
          </Button>
        </div>
      </section>
    </>
  );
};

export default Endorsements;
