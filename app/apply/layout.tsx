"use client";

import { useEffect, useState } from "react";
import PasswordGate from "@/components/PasswordGate";
import ApplyForm from "@/components/ApplyForm";

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  const [checked, setChecked] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    const app = localStorage.getItem("goon_application");
    if (app) setAlreadyApplied(true);
    setChecked(true);
  }, []);

  if (!checked) return null;

  if (alreadyApplied) {
    return (
      <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center px-6 text-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mb-6"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <h2 className="text-2xl sm:text-3xl text-gold font-heading font-bold mb-4">
          Application Received
        </h2>
        <p className="font-body text-lg text-ivory/80 max-w-md">
          We&apos;ve already received your application. We&apos;ll be in touch.
        </p>
        <a href="/" className="btn-gold mt-8">
          Return Home
        </a>
      </div>
    );
  }

  return <PasswordGate>{children}</PasswordGate>;
}