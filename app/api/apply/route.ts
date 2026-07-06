import { NextResponse } from "next/server";

const applications: {
  id: string;
  name: string;
  email: string;
  phone: string;
  instagram: string;
  why: string;
  timestamp: string;
  status: string;
}[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, instagram, why } = body;

    if (!name || !email || !why) {
      return NextResponse.json({ error: "Name, email, and why are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const entry = {
      id: crypto.randomUUID(),
      name,
      email,
      phone: phone || "",
      instagram: instagram || "",
      why,
      timestamp: new Date().toISOString(),
      status: "pending",
    };
    applications.push(entry);

    return NextResponse.json({ message: "Application received", entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}