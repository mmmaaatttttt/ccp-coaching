import Link from "next/link";
import Circles from "common/components/circles";
import Logo from "common/components/logo";
import Socials from "common/components/socials";
import { contactLink, links } from "common/components/header/constants";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <Circles
      className={styles.circles}
      size={560}
      radii={[130, 200, 270]}
      opacity={0.12}
    />
    <div className={`container ${styles.inner}`}>
      <div className={styles.top}>
        <Link href="/" className={styles.brand}>
          <Logo size={64} color="#ffffff" strokeWidth={9} />
          <span className={styles.wordmark}>
            Conscious
            <br />
            Connected
            <br />
            Parenting
          </span>
        </Link>
        <nav aria-label="Footer" className={styles.nav}>
          {[...links, contactLink].map(({ path, text }) => (
            <Link href={path} key={path}>
              {text}
            </Link>
          ))}
        </nav>
        <Socials tone="light" />
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Conscious Connected Parenting</span>
        <Link href="/privacy">Privacy policy</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
