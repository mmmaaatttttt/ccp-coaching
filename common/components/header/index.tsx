import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Button from "common/components/button";
import Logo from "common/components/logo";
import { links } from "./constants";
import styles from "./Header.module.css";

const Header = () => {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} onClick={close}>
          <Logo size={52} />
          <span className={styles.wordmark}>
            Conscious
            <br />
            Connected
            <br />
            Parenting
          </span>
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(o => !o)}
        >
          <span className={styles.bars} aria-hidden="true" />
          Menu
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${styles.nav} ${open ? styles.open : ""}`}
        >
          {links.map(({ path, text }) => (
            <Link
              href={path}
              key={path}
              className={styles.link}
              aria-current={pathname === path ? "page" : undefined}
              onClick={close}
            >
              {text}
            </Link>
          ))}
          <Button
            href="/contact"
            size="sm"
            className={styles.cta}
            onClick={close}
            current={pathname === "/contact"}
          >
            Book a call
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
