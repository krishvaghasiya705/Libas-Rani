import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import heroBride from "@/assets/hero-bride.jpg";
import styling from "@/assets/styling.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Atelier — Libas Rani" },
      { name: "description", content: "The story behind Libas Rani — a bridal atelier in Surat dedicated to royal beauty and cinematic styling." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— The Atelier</p>
          <h1 className="font-display text-6xl leading-[1] md:text-9xl">
            A house built on <span className="italic text-gradient-royal">silk, light <br />and silence.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1400px] gap-12 px-6 md:grid-cols-2 md:px-10">
        <Reveal>
          <img src={heroBride} alt="Bride" loading="lazy" width={1536} height={1920} className="aspect-[3/4] w-full rounded-2xl object-cover" />
        </Reveal>
        <Reveal delay={0.15}>
          <div className="md:pt-20">
            <p className="text-lg leading-relaxed text-foreground/75">
              Libas Rani was born from a quiet obsession — that an Indian bride deserves
              more than a service. She deserves an experience that holds her, listens to her,
              and translates her story into fabric and brush.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-foreground/75">
              Founded in Surat, the silk capital of India, our atelier blends old-world
              craftsmanship with contemporary editorial direction. Each look is composed by
              hand. Each piece in our rental wardrobe is chosen for its soul, not its season.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-foreground/10 pt-10">
              {[
                ["Founded", "Surat, India"],
                ["Philosophy", "Quiet luxury"],
                ["Specialty", "Bridal direction"],
                ["Atelier", "By appointment"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">{k}</p>
                  <p className="mt-2 font-display text-2xl">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-32 max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl">
            <img src={styling} alt="Wedding styling" loading="lazy" width={1280} height={1600} className="h-[60vh] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-10 md:p-16">
              <p className="max-w-2xl font-display text-3xl italic md:text-5xl">
                &ldquo;We do not chase the trend. We chase the feeling that makes a
                wedding album worth opening a decade later.&rdquo;
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/60">— The Founder, Libas Rani</p>
            </div>
          </div>
        </Reveal>
      </section>
      <div className="h-32" />
    </div>
  );
}
