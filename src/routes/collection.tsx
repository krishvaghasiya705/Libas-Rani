import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { useState } from "react";
import lehenga from "@/assets/lehenga.jpg";
import saree from "@/assets/saree.jpg";
import makeup from "@/assets/makeup.jpg";
import heroBride from "@/assets/hero-bride.jpg";
import hair from "@/assets/hair.jpg";
import mehendi from "@/assets/mehendi.jpg";
import styling from "@/assets/styling.jpg";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Collection — Libas Rani Rental Wardrobe" },
      { name: "description", content: "Designer lehengas, cholis and sarees available for rental at Libas Rani, Surat." },
    ],
  }),
  component: Collection,
});

const pieces = [
  { name: "Gulaab Velvet", cat: "Bridal", color: "Magenta", img: lehenga, price: "₹14,000" },
  { name: "Rani Silk", cat: "Reception", color: "Plum", img: heroBride, price: "₹18,000" },
  { name: "Mehfil Rose", cat: "Sangeet", color: "Rose", img: saree, price: "₹9,500" },
  { name: "Sona Maharani", cat: "Bridal", color: "Gold", img: makeup, price: "₹22,000" },
  { name: "Jasmine Veil", cat: "Reception", color: "Ivory", img: hair, price: "₹11,000" },
  { name: "Henna Court", cat: "Mehendi", color: "Wine", img: mehendi, price: "₹7,500" },
  { name: "Raat Rani", cat: "Sangeet", color: "Plum", img: styling, price: "₹12,500" },
  { name: "Begum Royale", cat: "Bridal", color: "Magenta", img: lehenga, price: "₹19,000" },
];

const cats = ["All", "Bridal", "Reception", "Sangeet", "Mehendi"] as const;

function Collection() {
  const [filter, setFilter] = useState<(typeof cats)[number]>("All");
  const items = pieces.filter((p) => filter === "All" || p.cat === filter);

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Rental Wardrobe</p>
          <h1 className="font-display text-6xl leading-[1] md:text-9xl">
            Heirlooms, <span className="italic text-gradient-royal">on loan.</span>
          </h1>
          <p className="mt-8 max-w-xl text-foreground/70">
            A curated wardrobe of over three hundred designer pieces. Reserve a fitting and
            slip into the silhouette of your wedding.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.3em] transition ${
                filter === c
                  ? "border-transparent bg-gradient-royal text-white"
                  : "border-foreground/20 text-foreground/70 hover:bg-foreground/5"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.name + i} delay={i * 0.04}>
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <img src={p.img} alt={p.name} loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[10px] uppercase tracking-[0.3em] backdrop-blur">{p.cat}</span>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-xl">{p.name}</h3>
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">{p.color}</p>
                  </div>
                  <p className="text-sm text-foreground/80">{p.price}<span className="text-foreground/40"> / day</span></p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="h-32" />
    </div>
  );
}
