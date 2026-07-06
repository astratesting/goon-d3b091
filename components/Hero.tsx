"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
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

  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="fade-in-section min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
    >
      <span className="badge-gold mb-8">Coming Soon</span>

      <h1 className="text-7xl sm:text-8xl md:text-[96px] text-gold font-heading font-bold leading-none mb-6">
        GOON
      </h1>

      <p className="font-body italic text-xl sm:text-2xl md:text-[28px] text-ivory mb-8 max-w-2xl">
        An aristocratic salon for the queer vanguard.
      </p>

      <p className="font-body text-lg sm:text-xl text-ivory/80 max-w-xl leading-relaxed">
        A private sanctuary for gay men in the heart of West Hollywood —
        where premium grooming meets the spirit of a 1920s Parisian salon.
        No compromises, no discomfort, no explanations necessary.
      </p>

      <button onClick={scrollToWaitlist} className="btn-gold mt-10">
        Join the Waitlist
      </button>

      <div className="divider-gold mt-16" />
    </section>
  );
}