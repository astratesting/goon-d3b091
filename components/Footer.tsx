export default function Footer() {
  return (
    <footer className="py-20 px-6 text-center">
      <p className="font-heading text-gold text-base mb-2">GOON</p>
      <p className="font-body text-xs text-ivory/60">
        &copy; {new Date().getFullYear()} Goon. All rights reserved.
      </p>
    </footer>
  );
}