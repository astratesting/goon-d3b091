import Hero from "@/components/Hero";
import Waitlist from "@/components/Waitlist";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-8">
        <span className="text-2xl text-gold font-heading font-bold">GOON</span>
        <Link
          href="/apply"
          className="font-body text-ivory/80 hover:text-gold transition-colors text-lg"
        >
          Apply
        </Link>
      </nav>

      <Hero />

      <section className="fade-in-section py-24 sm:py-32 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl sm:text-5xl text-gold font-heading font-bold text-center mb-16">
            What We&apos;re Building
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-charcoal-light border border-gold/20 rounded-sm p-8">
              <div className="mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl text-gold font-body font-semibold mb-3">
                A Sanctuary for the Queer Gaze
              </h3>
              <p className="font-body text-ivory/80 leading-relaxed">
                A space designed entirely for gay men — where you can relax, be
                yourself, and receive services from providers who understand
                you, without explanation or apology.
              </p>
            </div>

            <div className="bg-charcoal-light border border-gold/20 rounded-sm p-8">
              <div className="mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl text-gold font-body font-semibold mb-3">
                Premium Grooming, Reimagined
              </h3>
              <p className="font-body text-ivory/80 leading-relaxed">
                Expert barbering, skincare, massage, and body treatments —
                delivered with cultural competence and genuine care for our
                community&apos;s aesthetics and needs.
              </p>
            </div>

            <div className="bg-charcoal-light border border-gold/20 rounded-sm p-8">
              <div className="mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl text-gold font-body font-semibold mb-3">
                The Salon as Salon
              </h3>
              <p className="font-body text-ivory/80 leading-relaxed">
                More than grooming: a modern revival of the 1920s Parisian
                salon — a gathering place for conversation, connection, and
                the queer vanguard.
              </p>
            </div>

            <div className="bg-charcoal-light border border-gold/20 rounded-sm p-8">
              <div className="mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl text-gold font-body font-semibold mb-3">
                Discretion &amp; Belonging
              </h3>
              <p className="font-body text-ivory/80 leading-relaxed">
                Private suites, a members-first ethos, and an atmosphere that
                values discretion as highly as design — because the best
                experiences don&apos;t need to announce themselves.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      <Waitlist />

      <div className="divider-gold" />

      <FAQ />

      <Footer />
    </main>
  );
}