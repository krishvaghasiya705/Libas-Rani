import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import heroBride from "@/assets/hero-bride.jpg";
import makeup from "@/assets/makeup.jpg";
import lehenga from "@/assets/lehenga.jpg";
import hair from "@/assets/hair.jpg";
import saree from "@/assets/saree.jpg";
import mehendi from "@/assets/mehendi.jpg";
import styling from "@/assets/styling.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Libas Rani" },
      { name: "description", content: "A cinematic gallery of brides, looks and behind-the-scenes from Libas Rani atelier." },
    ],
  }),
  component: Gallery,
});

const imgs = [
  { src: heroBride, h: "tall" },
  { src: mehendi, h: "tall" },
  { src: makeup, h: "tall" },
  { src: lehenga, h: "short" },
  { src: hair, h: "tall" },
  { src: saree, h: "short" },
  { src: styling, h: "tall" },
  { src: makeup, h: "short" },
  { src: heroBride, h: "tall" },
];

function Gallery() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Gallery</p>
          <h1 className="font-display text-6xl leading-[1] md:text-9xl">
            Stills from <span className="italic text-gradient-royal">our brides.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-[1400px] px-6 md:px-10">
        <div className="columns-1 gap-6 md:columns-3">
          {imgs.map((m, i) => (
            <Reveal key={i} delay={(i % 6) * 0.05}>
              <div className={`mb-6 overflow-hidden rounded-2xl ${m.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <img src={m.src} alt="" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="h-32" />
    </div>
  );
}
