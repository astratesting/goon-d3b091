"use client";

import { useState, useEffect, useRef } from "react";
import { submitWaitlist } from "@/lib/api";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [alreadySignedUp, setAlreadySignedUp] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("goon_waitlist_email");
    if (stored) {
      setAlreadySignedUp(true);
      setEmail(stored);
    }
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const validateEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email.");
      return;
    }
    setStatus("loading");
    try {
      localStorage.setItem("goon_waitlist_email", email);
      await submitWaitlist(email);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  if (alreadySignedUp && status !== "error") {
    return (
      <section
        ref={sectionRef}
        id="waitlist"
        className="fade-in-section py-24 sm:py-32 px-6"
      >
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl text-gold font-heading font-bold mb-4">
            Secure Your Place
          </h2>
          <div className="flex items-center justify-center gap-3 text-ivory font-body text-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            You&apos;re on the list. We&apos;ll be in touch.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="fade-in-section py-24 sm:py-32 px-6"
    >
      <div className="max-w-[600px] mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl text-gold font-heading font-bold mb-4">
          Secure Your Place
        </h2>
        <p className="font-body text-lg text-ivory/80 mb-8">
          Be among the first to know when we open our doors.
        </p>

        {status === "success" ? (
          <div className="flex items-center justify-center gap-3 text-ivory font-body text-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            You&apos;re on the list. We&apos;ll be in touch.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Your email address"
                className="input-dark flex-1"
                disabled={status === "loading"}
              />
              <button
                type="submit"
                className="btn-gold whitespace-nowrap"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Submitting…" : "Submit"}
              </button>
            </div>
            {status === "error" && (
              <p className="text-flame font-body text-sm">{errorMsg}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}