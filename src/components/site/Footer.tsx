import { Link } from "@tanstack/react-router";
import { Instagram, Phone, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 bg-gradient-silk grain pt-24">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="absolute -top-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-foreground/50">A letter from the atelier</p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl italic leading-[1.1] md:text-6xl">
            Every bride deserves to feel like
            <span className="text-gradient-royal"> her own queen.</span>
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-royal px-8 py-4 text-xs uppercase tracking-[0.3em] text-white shadow-glow transition hover:scale-[1.02]"
          >
            Begin your story
          </Link>
        </div>

        <div className="grid gap-12 border-t border-foreground/10 py-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-display text-3xl">
              Libas <span className="text-gradient-royal italic">Rani</span>
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/60">
              A bridal atelier rooted in Surat — crafting timeless makeovers, designer rentals,
              and unforgettable wedding-day stories.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-foreground/40">Explore</p>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link to="/collection" className="hover:text-foreground">Collection</Link></li>
              <li><Link to="/gallery" className="hover:text-foreground">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-foreground">Atelier</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-foreground/40">Visit</p>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li className="flex items-start gap-2"><MapPin size={14} className="mt-1 shrink-0" /> Near Swaminarayan Mandir, Mota Varachha, Surat</li>
              <li className="flex items-center gap-2"><Phone size={14} /> By appointment</li>
              <li className="flex items-center gap-2"><Mail size={14} /> hello@libasrani.in</li>
              <li>
                <a href="https://www.instagram.com/libas.rani/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                  <Instagram size={14} /> @libas.rani
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-8 text-xs uppercase tracking-[0.25em] text-foreground/40 md:flex-row">
          <span>© {new Date().getFullYear()} Libas Rani Bridal Atelier</span>
          <span>Crafted with devotion in Surat, India</span>
        </div>
      </div>
    </footer>
  );
}
