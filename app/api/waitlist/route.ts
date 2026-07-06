import { NextResponse } from "next/server";

const waitlist: { id: string; email: string; timestamp: string; source: string }[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const existing = waitlist.find((e) => e.email === email);
    if (existing) {
      return NextResponse.json({ message: "Already on waitlist", entry: existing }, { status: 200 });
    }

    const entry = {
      id: crypto.randomUUID(),
      email,
      timestamp: new Date().toISOString(),
      source: "landing_page",
    };
    waitlist.push(entry);

    return NextResponse.json({ message: "Added to waitlist", entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}