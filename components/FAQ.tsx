"use client";

import { useState, useRef, useEffect } from "react";

const faqs = [
  {
    q: "When will Goon open?",
    a: "We're targeting late 2026. Join the waitlist for updates.",
  },
  {
    q: "Who is Goon for?",
    a: "Goon is a salon and spa for gay men who want more than a haircut — a sanctuary designed by and for our community.",
  },
  {
    q: "Where will you be located?",
    a: "West Hollywood, near the intersection of Santa Monica and Robertson.",
  },
  {
    q: "How do I become a Founding Member?",
    a: "Founding Members are selected by application. If you're interested, visit our Apply page.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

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

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="fade-in-section py-24 sm:py-32 px-6"
    >
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-3xl sm:text-4xl text-gold font-heading font-bold mb-12 text-center">
          Questions
        </h2>

        <div className="space-y-1">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gold/20">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between py-5 text-left font-body text-lg sm:text-xl text-gold font-semibold hover:text-gold/80 transition-colors"
              >
                <span>{faq.q}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transform transition-transform duration-300 shrink-0 ml-4 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40 pb-5" : "max-h-0"
                }`}
              >
                <p className="font-body text-ivory/80 text-base sm:text-lg leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}