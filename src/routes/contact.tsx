import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { Instagram, Phone, MapPin, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — Libas Rani" },
      { name: "description", content: "Book a bridal consultation at Libas Rani in Surat. By appointment only." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-foreground/50">— Reserve</p>
          <h1 className="font-display text-6xl leading-[1] md:text-9xl">
            Begin the <span className="italic text-gradient-royal">conversation.</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1400px] gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-lg text-foreground/75">
              We accept a limited number of brides each season. Share a few details and our
              atelier director will respond within 24 hours.
            </p>
            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="mt-1 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Atelier</p>
                  <p className="mt-1 text-foreground/90">Near Swaminarayan Mandir,<br />Mota Varachha, Surat, Gujarat</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={18} className="mt-1 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Phone</p>
                  <p className="mt-1 text-foreground/90">By appointment</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={18} className="mt-1 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Email</p>
                  <p className="mt-1 text-foreground/90">hello@libasrani.in</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Instagram size={18} className="mt-1 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Instagram</p>
                  <a href="https://www.instagram.com/libas.rani/" target="_blank" rel="noreferrer" className="mt-1 block text-foreground/90 hover:text-foreground">@libas.rani</a>
                </div>
              </li>
            </ul>

            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-foreground/30 px-6 py-3 text-xs uppercase tracking-[0.3em] hover:bg-foreground/5"
            >
              <MessageCircle size={14} /> WhatsApp the atelier
            </a>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal delay={0.15}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="glass rounded-3xl p-8 md:p-10"
            >
              {sent ? (
                <div className="py-16 text-center">
                  <p className="font-display text-4xl italic text-gradient-royal">Thank you.</p>
                  <p className="mt-4 text-foreground/70">Your request is with our atelier. We will reply within a day.</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  <Field label="Your name" name="name" />
                  <div className="grid gap-6 md:grid-cols-2">
                    <Field label="Phone" name="phone" type="tel" />
                    <Field label="Email" name="email" type="email" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Field label="Wedding date" name="date" type="date" />
                    <SelectField label="Service" name="service" options={["Bridal Makeup", "Hair Styling", "Rental Lehenga", "Saree Draping", "Mehendi", "Full Wedding Direction"]} />
                  </div>
                  <TextAreaField label="Tell us about your day" name="message" />
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-royal px-8 py-4 text-xs uppercase tracking-[0.3em] text-white shadow-glow transition hover:scale-[1.01]"
                  >
                    Send Inquiry
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>
      <div className="h-32" />
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50">{label}</span>
      <input
        type={type}
        name={name}
        required
        className="mt-2 w-full border-0 border-b border-foreground/20 bg-transparent py-3 text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}
function TextAreaField({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="mt-2 w-full resize-none border-0 border-b border-foreground/20 bg-transparent py-3 text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}
function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50">{label}</span>
      <select name={name} className="mt-2 w-full border-0 border-b border-foreground/20 bg-transparent py-3 text-foreground outline-none focus:border-primary">
        {options.map((o) => <option key={o} value={o} className="bg-background">{o}</option>)}
      </select>
    </label>
  );
}
