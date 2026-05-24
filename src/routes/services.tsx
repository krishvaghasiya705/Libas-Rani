import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { ArrowUpRight } from "lucide-react";
import makeup from "@/assets/makeup.jpg";
import lehenga from "@/assets/lehenga.jpg";
import hair from "@/assets/hair.jpg";
import saree from "@/assets/saree.jpg";
import mehendi from "@/assets/mehendi.jpg";
import styling from "@/assets/styling.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Libas Rani Bridal Atelier" },
      { name: "description", content: "Bridal makeup, hair styling, designer rentals, saree draping, mehendi and wedding-day direction in Surat." },
    ],
  }),
  component: Services,
});

const services = [
  { n: "01", t: "Bridal Makeup", p: "HD & airbrush bridal artistry. Trials, day-of looks, and ceremony retouches.", from: "₹18,000", img: makeup },
  { n: "02", t: "Hair Styling", p: "Sculpted updos, regal braids, floral crowns and reception waves.", from: "₹6,500", img: hair },
  { n: "03", t: "Rental Lehenga", p: "A wardrobe of 300+ designer cholis — yours for ceremony or week.", from: "₹12,000", img: lehenga },
  { n: "04", t: "Saree Draping", p: "Eleven signature drape styles — Gujarati, Bengali, butterfly and beyond.", from: "₹3,500", img: saree },
  { n: "05", t: "Mehendi & Jewelry", p: "Bridal henna artists, kundan styling and finishing direction.", from: "₹4,000", img: mehendi },
  { n: "06", t: "Wedding Direction", p: "End-to-end styling for bride and entourage across every ceremony.", from: "On request", img: styling },
];

function Services() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Services</p>
          <h1 className="font-display text-6xl leading-[1] md:text-9xl">
            Every ritual, <span className="italic text-gradient-royal">composed.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-[1400px] px-6 md:px-10">
        <div className="divide-y divide-foreground/10 border-y border-foreground/10">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.04}>
              <Link to="/contact" className="group grid items-center gap-6 py-10 md:grid-cols-12">
                <div className="md:col-span-1 text-xs uppercase tracking-[0.3em] text-foreground/40">{s.n}</div>
                <div className="md:col-span-3">
                  <h3 className="font-display text-3xl md:text-5xl transition-colors group-hover:text-gradient-royal">{s.t}</h3>
                </div>
                <div className="md:col-span-5 text-foreground/70">{s.p}</div>
                <div className="md:col-span-2 text-sm text-foreground/70">From <span className="text-foreground">{s.from}</span></div>
                <div className="md:col-span-1 hidden md:flex justify-end">
                  <div className="relative h-24 w-24 overflow-hidden rounded-xl">
                    <img src={s.img} alt={s.t} loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link to="/contact" className="group inline-flex items-center gap-3 rounded-full bg-gradient-royal px-8 py-4 text-xs uppercase tracking-[0.3em] text-white shadow-glow">
            Reserve a consultation <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <div className="h-32" />
    </div>
  );
}
