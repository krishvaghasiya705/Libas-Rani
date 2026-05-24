import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import heroBride from "@/assets/hero-bride.jpg";
import makeup from "@/assets/makeup.jpg";
import lehenga from "@/assets/lehenga.jpg";
import hair from "@/assets/hair.jpg";
import saree from "@/assets/saree.jpg";
import mehendi from "@/assets/mehendi.jpg";
import styling from "@/assets/styling.jpg";
import { Reveal, SplitHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Libas Rani — Royal Bridal Atelier in Surat" },
      { name: "description", content: "Cinematic bridal makeup, designer rental lehengas, hair, saree draping & wedding-day styling at Libas Rani, Surat." },
    ],
  }),
  component: Home,
});

const services = [
  { title: "Bridal Makeup", text: "HD & airbrush artistry crafted for the camera and the soul.", img: makeup },
  { title: "Hair Styling", text: "Sculpted updos, braids and floral crowns for every ceremony.", img: hair },
  { title: "Rental Lehenga", text: "A curated wardrobe of designer cholis — yours for the day.", img: lehenga },
  { title: "Saree Draping", text: "Nine yards of poetry, draped in eleven signature styles.", img: saree },
  { title: "Mehendi & Adornment", text: "Henna, jewelry styling and finishing touches that last.", img: mehendi },
  { title: "Wedding Styling", text: "End-to-end direction for the bride and her entourage.", img: styling },
];

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Services />
      <Collection />
      <Numbers />
      <Testimonials />
      <CTA />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[700px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroBride}
          alt="Bride in deep magenta lehenga with kundan jewelry"
          width={1536}
          height={1920}
          className="h-full w-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
      </motion.div>

      {/* floating silk particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-gold/60"
            style={{
              left: `${(i * 83) % 100}%`,
              top: `${(i * 47) % 100}%`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 6 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-24 md:px-10 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-foreground/70"
        >
          <span className="h-px w-12 bg-gold/60" /> Bridal Atelier · Surat
        </motion.p>
        <SplitHeading
          text="Where royal beauty"
          className="font-display text-[14vw] font-light leading-[0.95] tracking-tight md:text-[8.5vw]"
        />
        <SplitHeading
          text="meets bridal dreams."
          className="font-display text-[14vw] font-light italic leading-[0.95] tracking-tight text-gradient-royal md:text-[8.5vw]"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg"
        >
          Luxury bridal makeovers, designer rental cholis and timeless beauty —
          crafted for the woman who arrives like a story already told.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-royal px-8 py-4 text-xs uppercase tracking-[0.3em] text-white shadow-glow transition hover:scale-[1.02]"
          >
            Book Appointment
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 rounded-full border border-foreground/30 px-8 py-4 text-xs uppercase tracking-[0.3em] text-foreground transition hover:bg-foreground/5"
          >
            Explore Collection
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        className="absolute bottom-6 right-6 z-10 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-foreground/50 md:right-10"
      >
        <span className="h-12 w-px bg-foreground/30" />
        Scroll
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = ["Bridal Makeup", "✦", "Designer Rentals", "✦", "Hair Styling", "✦", "Saree Draping", "✦", "Wedding Direction", "✦"];
  return (
    <div className="relative overflow-hidden border-y border-foreground/10 bg-gradient-silk py-6">
      <div className="marquee-track flex whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="px-8 font-display text-3xl italic text-foreground/70 md:text-5xl">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— The House of Libas Rani</p>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
              A sanctuary for the
              <span className="italic text-gradient-royal"> modern Indian bride.</span>
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed text-foreground/70 md:text-xl">
              Born in the silk city of Surat, Libas Rani is more than a salon — it is a
              choreography of light, fabric and feeling. Every brush stroke is intentional.
              Every drape, deliberate. We do not chase trends; we craft heirlooms of a single day.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-foreground/10 pt-10">
              <div>
                <p className="font-display text-5xl text-gradient-royal">1.2k+</p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-foreground/50">Brides adorned</p>
              </div>
              <div>
                <p className="font-display text-5xl text-gradient-royal">300+</p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-foreground/50">Designer rentals</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— What we craft</p>
            <h2 className="font-display text-5xl leading-[1] md:text-7xl">
              Services <span className="italic text-gradient-royal">in residence</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/services" className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground/70 hover:text-foreground">
              View all <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="group relative h-[480px] overflow-hidden bg-background">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1280}
                  height={1600}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-gold/80">0{i + 1}</p>
                  <h3 className="font-display text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/70 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {s.text}
                  </p>
                </div>
                <div className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-foreground/30 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight size={14} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collection() {
  return (
    <section className="relative overflow-hidden py-32 md:py-48">
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5 md:sticky md:top-32 md:self-start">
            <Reveal>
              <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— The Rental Wardrobe</p>
              <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
                Lehengas <span className="italic text-gradient-royal">borrowed,</span><br />
                memories <span className="italic text-gradient-royal">owned.</span>
              </h2>
              <p className="mt-6 max-w-md text-foreground/70">
                Over three hundred designer pieces — from minimalist ivories to maximalist
                magentas — curated for sangeet, reception and the moment that matters most.
              </p>
              <Link to="/collection" className="mt-10 inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-3 text-xs uppercase tracking-[0.3em] hover:bg-foreground/5">
                Browse Collection <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="grid grid-cols-2 gap-4">
              <Reveal>
                <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                  <img src={lehenga} alt="Magenta lehenga" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
                  <img src={saree} alt="Pink saree drape" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                  <img src={mehendi} alt="Mehendi" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
                  <img src={hair} alt="Bridal hair" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const stats = [
    { k: "12+", l: "Years in atelier" },
    { k: "1,200", l: "Brides styled" },
    { k: "300+", l: "Rental pieces" },
    { k: "5.0", l: "Average rating" },
  ];
  return (
    <section className="relative border-y border-foreground/10 bg-gradient-silk py-20">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:grid-cols-4 md:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.05}>
            <div className="text-center md:text-left">
              <p className="font-display text-6xl text-gradient-royal md:text-7xl">{s.k}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-foreground/50">{s.l}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const ts = [
    { name: "Aanya M.", role: "Bride · Surat", text: "I have never felt more like myself, and more like a queen, in the same breath. Libas Rani gave me the wedding I had dreamed of since I was a girl." },
    { name: "Riya S.", role: "Bride · Mumbai", text: "Every detail — from the kundan placement to the dupatta drape — felt composed like a film. They didn't just dress me; they directed my entrance." },
    { name: "Ishita P.", role: "Bride · Vadodara", text: "Borrowed the lehenga, kept the memory. The team made me feel held, calm, and unforgettably beautiful." },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-4 text-center text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Whispers from our brides</p>
          <h2 className="mx-auto max-w-3xl text-center font-display text-5xl leading-[1.05] md:text-7xl">
            Letters from <span className="italic text-gradient-royal">the aisle.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {ts.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <article className="glass relative h-full rounded-2xl p-8">
                <div className="mb-6 flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} fill="currentColor" strokeWidth={0} />)}
                </div>
                <p className="font-display text-2xl italic leading-snug text-foreground/90">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-foreground/10 pt-6">
                  <div>
                    <p className="font-display text-lg">{t.name}</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">{t.role}</p>
                  </div>
                  <Sparkles size={18} className="text-gold/70" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-foreground/10">
          <img src={styling} alt="Bride and entourage" loading="lazy" width={1280} height={1600} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
          <div className="relative grid gap-10 p-10 md:grid-cols-2 md:p-20">
            <div>
              <Reveal>
                <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Reserve the date</p>
                <h2 className="font-display text-5xl leading-[1] md:text-7xl">
                  Your story <br /><span className="italic text-gradient-royal">begins here.</span>
                </h2>
                <p className="mt-6 max-w-md text-foreground/70">
                  Slots fill quickly during wedding season. Reserve a private consultation and
                  let us begin choreographing your day.
                </p>
              </Reveal>
            </div>
            <div className="flex flex-col items-start justify-center gap-4 md:items-end">
              <Reveal delay={0.2}>
                <Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-gradient-royal px-8 py-4 text-xs uppercase tracking-[0.3em] text-white shadow-glow">
                  Book Consultation <ArrowUpRight size={16} />
                </Link>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Or message us on Instagram @libas.rani
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
