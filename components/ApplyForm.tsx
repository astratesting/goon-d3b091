"use client";

import { useState } from "react";
import { submitApplication } from "@/lib/api";

export default function ApplyForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    instagram: "",
    why: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.why.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const appData = { ...form, timestamp: new Date().toISOString() };
      localStorage.setItem("goon_application", JSON.stringify(appData));
      await submitApplication(appData);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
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
          Thank you. We&apos;ll review your application and be in touch.
        </p>
        <a href="/" className="btn-gold mt-8">
          Return Home
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-[600px]">
        <h2 className="text-3xl sm:text-4xl text-gold font-heading font-bold mb-4 text-center">
          Founding Member Application
        </h2>
        <p className="font-body text-lg text-ivory/80 mb-10 text-center">
          We&apos;re selecting a small cohort of founding members. Tell us about
          yourself.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-ui text-xs uppercase tracking-wider text-gold mb-2">
              Full Name <span className="text-flame">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="input-dark"
            />
          </div>

          <div>
            <label className="block font-ui text-xs uppercase tracking-wider text-gold mb-2">
              Email <span className="text-flame">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="input-dark"
            />
          </div>

          <div>
            <label className="block font-ui text-xs uppercase tracking-wider text-gold mb-2">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="(310) 555-0123"
              className="input-dark"
            />
          </div>

          <div>
            <label className="block font-ui text-xs uppercase tracking-wider text-gold mb-2">
              Instagram Handle
            </label>
            <input
              type="text"
              name="instagram"
              value={form.instagram}
              onChange={handleChange}
              placeholder="@username"
              className="input-dark"
            />
          </div>

          <div>
            <label className="block font-ui text-xs uppercase tracking-wider text-gold mb-2">
              Why do you want to be a Founding Member?{" "}
              <span className="text-flame">*</span>
            </label>
            <textarea
              name="why"
              value={form.why}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us why you're interested…"
              className="textarea-dark"
            />
          </div>

          {status === "error" && (
            <p className="text-flame font-body text-sm">{errorMsg}</p>
          )}

          <button
            type="submit"
            className="btn-gold w-full"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Submitting…" : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}