const API_BASE = "/api";

export async function submitWaitlist(email: string) {
  const res = await fetch(`${API_BASE}/waitlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    throw new Error("Waitlist submission failed");
  }
  return res.json();
}

export async function submitApplication(data: Record<string, string>) {
  const res = await fetch(`${API_BASE}/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error("Application submission failed");
  }
  return res.json();
}