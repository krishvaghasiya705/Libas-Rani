import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Instagram, Phone } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Atelier" },
  { to: "/services", label: "Services" },
  { to: "/collection", label: "Collection" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
          <Link to="/" className="group flex items-center gap-3">
            <span className="font-display text-2xl tracking-wide text-foreground">
              Libas <span className="text-gradient-royal italic">Rani</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {links.slice(1, -1).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="group relative text-xs uppercase tracking-[0.25em] text-foreground/70 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-royal transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden rounded-full border border-foreground/20 px-5 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-all hover:border-foreground/60 hover:bg-foreground/5 md:inline-flex"
            >
              Book Now
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-foreground/20 text-foreground transition hover:bg-foreground/5"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-2xl"
          >
            <div className="absolute inset-0 bg-veil opacity-60" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between px-6 py-6 md:px-10">
                <span className="font-display text-2xl tracking-wide">
                  Libas <span className="text-gradient-royal italic">Rani</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-foreground/20"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="group block font-display text-5xl tracking-tight text-foreground/80 transition-colors hover:text-transparent hover:bg-gradient-royal hover:bg-clip-text md:text-7xl"
                    >
                      {l.label}
                    </Link>

                  </motion.div>
                ))}
              </nav>
              <div className="flex items-center justify-between gap-6 px-6 py-8 text-xs uppercase tracking-[0.25em] text-foreground/60 md:px-10">
                <span>Surat · Gujarat</span>
                <div className="flex items-center gap-5">
                  <a href="https://www.instagram.com/libas.rani/" target="_blank" rel="noreferrer" className="hover:text-foreground">
                    <Instagram size={16} />
                  </a>
                  <a href="tel:+910000000000" className="hover:text-foreground">
                    <Phone size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
