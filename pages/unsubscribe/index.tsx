import { useState } from "react";
import type { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import BaseHead from "common/components/base_head";
import Button from "common/components/button";
import styles from "./Unsubscribe.module.css";

type State = "ready" | "sending" | "done" | "error";

// DRAFT copy, for Meg's approval. Reached from the link in Meg's emails.
const Unsubscribe: NextPage = () => {
  const { query, isReady } = useRouter();
  const id = typeof query.id === "string" ? query.id : "";
  const [state, setState] = useState<State>("ready");

  const confirm = async () => {
    setState("sending");
    try {
      const res = await fetch(`/api/unsubscribe?id=${encodeURIComponent(id)}`, { method: "POST" });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <BaseHead prefix="Unsubscribe" noindex />
      <section className={`container ${styles.page}`}>
        <p className="eyebrow">Email preferences</p>
        {state === "done" ? (
          <>
            <h1 className={styles.h1}>You&apos;re unsubscribed</h1>
            <p className={styles.lead}>
              You won&apos;t get any more emails from Meg. If you change your
              mind, you can sign up again on the <Link href="/guides">guides page</Link>.
            </p>
          </>
        ) : isReady && !id ? (
          <>
            <h1 className={styles.h1}>This link isn&apos;t complete</h1>
            <p className={styles.lead}>
              Please use the unsubscribe link at the bottom of one of Meg&apos;s
              emails.
            </p>
          </>
        ) : (
          <>
            <h1 className={styles.h1}>Unsubscribe from Meg&apos;s emails?</h1>
            <p className={styles.lead}>
              You&apos;ll stop getting emails from Conscious Connected Parenting.
            </p>
            {state === "error" && (
              <p className={styles.error} role="alert">
                Something went wrong. Please try again in a minute.
              </p>
            )}
            <div>
              <Button onClick={confirm} disabled={!id || state === "sending"}>
                {state === "sending" ? "Unsubscribing…" : "Unsubscribe"}
              </Button>
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default Unsubscribe;
