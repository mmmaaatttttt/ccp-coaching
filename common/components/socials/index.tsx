import { Facebook, Instagram } from "react-bootstrap-icons";
import styles from "./Socials.module.css";

type SocialsProps = {
  /** "light" for dark backgrounds (footer). */
  tone?: "dark" | "light";
};

const Socials = ({ tone = "dark" }: SocialsProps) => (
  <div className={`${styles.socials} ${styles[tone]}`}>
    <a
      href="https://www.instagram.com/ccp_coaching/"
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram"
    >
      <Instagram size={20} aria-hidden="true" />
    </a>
    <a
      href="https://www.facebook.com/groups/388597486208321"
      target="_blank"
      rel="noreferrer"
      aria-label="Facebook group"
    >
      <Facebook size={20} aria-hidden="true" />
    </a>
  </div>
);

export default Socials;
