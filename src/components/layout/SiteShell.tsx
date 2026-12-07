import { Header } from "./Header";
import { Footer } from "./Footer";
import { MotionProvider } from "./MotionProvider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-[var(--radius-control)] bg-ink px-4 py-3 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        本文へスキップ
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </MotionProvider>
  );
}
