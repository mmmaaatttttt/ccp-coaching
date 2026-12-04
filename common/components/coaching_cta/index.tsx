import Button from "common/components/button";
import Circles from "common/components/circles";
import styles from "./CoachingCta.module.css";

type CoachingCtaProps = {
  /** "band" spans the page; "card" is a rounded box inside a column. */
  layout?: "band" | "card";
};

// Meg's words, from the last page of "Little Hands, Big Say".
const CoachingCta = ({ layout = "band" }: CoachingCtaProps) => (
  <section className={layout === "band" ? styles.band : styles.card}>
    {layout === "band" && (
      <Circles className={styles.rings} size={520} radii={[120, 190, 255]} opacity={0.14} />
    )}
    <div className={layout === "band" ? `container ${styles.inner}` : styles.inner}>
      <h2 className={styles.title}>You don&apos;t have to do this alone</h2>
      <p className={styles.text}>
        Conscious Connected Parenting offers 1:1 virtual coaching for parents
        who want to break old patterns and build real connection with their
        kids. If you&apos;d like support putting these ideas into practice,
        I&apos;d love to hear from you.
      </p>
      <div>
        <Button href="/contact" variant="peach" size="lg">
          Book a free discovery call
        </Button>
      </div>
    </div>
  </section>
);

export default CoachingCta;
