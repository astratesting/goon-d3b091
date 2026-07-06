"use client";

import { useState, useEffect } from "react";

const CORRECT_PASSWORD = "goon2024";

interface PasswordGateProps {
  children: React.ReactNode;
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [checked, setChecked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const access = localStorage.getItem("goon_apply_access");
    if (access === "true") {
      setAuthenticated(true);
    }
    setChecked(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      localStorage.setItem("goon_apply_access", "true");
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPassword("");
    }
  };

  if (!checked) {
    return null;
  }

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl sm:text-5xl text-gold font-heading font-bold mb-2">
        GOON
      </h1>
      <p className="font-body text-xl sm:text-2xl text-ivory mb-10">
        Founding Member Applications
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError(false);
          }}
          placeholder="Enter access code"
          className="input-dark text-center"
          autoFocus
        />
        {error && (
          <p className="text-flame font-body text-sm">
            Incorrect code. Please try again.
          </p>
        )}
        <button type="submit" className="btn-gold w-full">
          Enter
        </button>
      </form>

      <a href="/" className="mt-12 font-body text-ivory/60 hover:text-gold transition-colors text-sm">
        &larr; Back to Goon
      </a>
    </div>
  );
}