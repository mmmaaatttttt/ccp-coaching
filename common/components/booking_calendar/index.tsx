import { useEffect, useRef, useState } from "react";
import { InlineWidget, useCalendlyEventListener } from "react-calendly";
import Logo from "common/components/logo";
import styles from "./BookingCalendar.module.css";

const CALENDLY_URL = "https://calendly.com/ccpcoachmeg/30min";

// After this long, offer a link to open Calendly directly.
const SLOW_MS = 6000;
// Calendly tells us when the calendar is on screen ("event type viewed").
// If that message never arrives, uncover the iframe this long after it loads.
const FALLBACK_AFTER_LOAD_MS = 3000;

// Calendly's own spinner sits behind the white card, so we draw our own.
const NoSpinner = () => null;

type BookingCalendarProps = {
  className?: string;
};

const BookingCalendar = ({ className = "" }: BookingCalendarProps) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);

  useCalendlyEventListener({ onEventTypeViewed: () => setReady(true) });

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setSlow(true), SLOW_MS)
    ];
    const iframe = wrapper.current?.querySelector("iframe");
    const onLoad = () => {
      timers.push(setTimeout(() => setReady(true), FALLBACK_AFTER_LOAD_MS));
    };
    iframe?.addEventListener("load", onLoad);
    return () => {
      iframe?.removeEventListener("load", onLoad);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={wrapper} className={`${styles.calendar} ${className}`}>
      <InlineWidget
        url={CALENDLY_URL}
        styles={{ height: "720px", minWidth: "280px" }}
        pageSettings={{ primaryColor: "157a66", textColor: "23302c" }}
        iframeTitle="Book a discovery call with Meg"
        LoadingSpinner={NoSpinner}
      />
      <div
        className={`${styles.loading} ${ready ? styles.ready : ""}`}
        role="status"
        aria-hidden={ready}
      >
        <span className={styles.spinner}>
          <Logo size={64} strokeWidth={12} />
        </span>
        <p className={styles.label}>Loading Meg&apos;s calendar…</p>
        {slow && !ready && (
          <p className={styles.slow}>
            Taking a while?{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer">
              Open the calendar in a new tab
            </a>
          </p>
        )}
      </div>
    </div>
  );
};

export default BookingCalendar;
