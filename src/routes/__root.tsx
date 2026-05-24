import { createRootRouteWithContext, HeadContent, Outlet, Scripts, useRouter, Link } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import appCss from "../styles.css?url";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Preloader } from "@/components/site/Preloader";

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <p className="font-display text-[20vw] leading-none text-gradient-royal md:text-[160px]">404</p>
        <p className="mt-4 text-xs uppercase tracking-[0.4em] text-foreground/60">Lost in the silk</p>
        <Link to="/" className="mt-8 inline-block rounded-full border border-foreground/30 px-6 py-3 text-xs uppercase tracking-[0.3em] hover:bg-foreground/5">Return home</Link>
      </div>
    </div>
  );
}

function ErrorView({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-3xl">Something stirred in the veil.</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-full border border-foreground/30 px-6 py-3 text-xs uppercase tracking-[0.3em]">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Libas Rani — Bridal Atelier & Designer Rentals · Surat" },
      { name: "description", content: "Libas Rani is a luxury bridal atelier in Surat offering cinematic bridal makeup, hair styling, designer lehenga & choli rentals, saree draping, and wedding-day styling." },
      { name: "author", content: "Libas Rani" },
      { property: "og:title", content: "Libas Rani — Bridal Atelier & Designer Rentals" },
      { property: "og:description", content: "Royal bridal makeovers and designer rental lehengas in Surat, Gujarat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap" },
    ],
  }),
  shellComponent: Shell,
  component: Root,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function Root() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Preloader />
      <Nav />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
