"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { contactLabel, isFormReady, nav } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const onContact = pathname?.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setShowBar(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change (state adjustment during render).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = [...document.querySelectorAll<HTMLElement>("[data-menu-background]")].filter(
      (element) => !element.inert,
    );
    background.forEach((element) => (element.inert = true));
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onLayoutChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onLayoutChange);
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panel) {
        const items = [toggleRef.current, ...panel.querySelectorAll<HTMLElement>("a")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      background.forEach((element) => (element.inert = false));
      desktop.removeEventListener("change", onLayoutChange);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
          open
            ? "border-b border-transparent bg-night text-white"
            : scrolled
              ? "border-b border-rule bg-paper/95 backdrop-blur-sm"
              : "border-b border-transparent bg-paper"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6">
          <Link href="/" inert={open} aria-label="CONVERT STUDIO ホーム" className="-m-2 p-2">
            <Logo id="header-logo" dark={open} className="h-[18px] w-auto md:h-5" />
          </Link>

          <nav aria-label="メインナビゲーション" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-[var(--radius-control)] px-3 py-2 text-[14px] font-medium text-ink/75 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="ml-3">
                <Link
                  href="/contact/"
                  aria-current={onContact ? "page" : undefined}
                  className="inline-flex h-10 items-center rounded-[var(--radius-control)] bg-ink px-5 text-[14px] font-bold text-white transition-colors hover:bg-signal"
                >
                  {isFormReady() ? "お問い合わせ" : "お問い合わせ先"}
                </Link>
              </li>
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="on-dark fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-night text-white lg:hidden"
      >
        <nav
          aria-label="モバイルナビゲーション"
          className="container-x flex min-h-full flex-col pt-6 pb-10"
        >
          <ul className="border-t border-rule-dark">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className="border-b border-rule-dark motion-safe:animate-[menu-in_.45s_var(--ease-out-quart)_both]"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 text-[22px] font-bold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact/"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex min-h-14 items-center justify-center rounded-[var(--radius-control)] bg-signal text-base font-bold"
          >
            {contactLabel}
          </Link>
        </nav>
      </div>

      {/* Mobile persistent CTA: appears after the hero, never on the contact page. */}
      {!onContact && (
        <div
          className={`fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 md:hidden ${
            showBar && !open ? "translate-y-0" : "translate-y-full"
          }`}
          aria-hidden={!showBar || open}
          inert={!showBar || open}
        >
          <Link
            href="/contact/"
            className="flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-signal text-[15px] font-bold text-white"
          >
            {contactLabel}
          </Link>
        </div>
      )}
    </>
  );
}
