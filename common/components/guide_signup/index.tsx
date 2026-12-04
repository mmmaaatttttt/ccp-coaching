import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Button from "common/components/button";
import styles from "./GuideSignup.module.css";

/** sessionStorage key the thanks page reads for the personal download link. */
export const SIGNUP_KEY = "ccp-guide-signup";

export type SignupResult = { status: "subscribed" | "pending"; id: string };

// DRAFT copy (for Meg's approval): button, consent line and error messages.
const errors: Record<string, string> = {
  name: "Please enter your first name.",
  email: "Please enter a valid email address.",
  invalid: "That email address doesn't look right. Please check it and try again.",
  blocked: "We couldn't add that email address. Please try a different one.",
  failed: "Something went wrong on our end. Please try again in a minute."
};

type GuideSignupProps = {
  className?: string;
};

/**
 * First name + email form for the free Tricky Moments Cheat Sheet.
 * Posts to /api/subscribe, then goes to /guides/thanks.
 */
const GuideSignup = ({ className = "" }: GuideSignupProps) => {
  const router = useRouter();
  const uid = useId();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const form = new FormData(evt.currentTarget);
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.get("firstName"),
          email: form.get("email"),
          company: form.get("company")
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(errors[data.error] ?? errors.failed);
        setSending(false);
        return;
      }
      try {
        sessionStorage.setItem(SIGNUP_KEY, JSON.stringify(data as SignupResult));
      } catch {
        // Private mode or blocked storage: the thanks page still works without it.
      }
      await router.push("/guides/thanks");
    } catch {
      setError(errors.failed);
      setSending(false);
    }
  };

  return (
    <form className={`${styles.form} ${className}`} onSubmit={onSubmit}>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor={`${uid}-first`}>First name</label>
          <input
            id={`${uid}-first`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            maxLength={100}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${uid}-email`}>Email</label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </div>
      </div>
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className={styles.error} role="alert">
        {error}
      </p>
      <div>
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? "Sending…" : "Send me the cheat sheet"}
        </Button>
      </div>
      <p className={styles.consent}>
        You&apos;ll get the cheat sheet by email, plus occasional notes from Meg.
        Unsubscribe anytime. <Link href="/privacy">Privacy policy</Link>
      </p>
    </form>
  );
};

export default GuideSignup;
