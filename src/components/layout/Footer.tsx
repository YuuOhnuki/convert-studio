import Link from "next/link";
import { nav, site } from "@/config/site";
import { works } from "@/content/works";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="on-dark bg-night pb-24 text-white md:pb-0" data-menu-background>
      <div className="container-x grid-12 gap-y-12 pt-20 pb-12">
        <div className="col-span-12 md:col-span-5">
          <Logo id="footer-logo" dark className="h-6 w-auto text-white" />
          <p className="mt-6 max-w-[24em] text-sm leading-relaxed text-mist">
            デザインと集客導線を一体で設計するWeb制作スタジオ。
          </p>
        </div>
        <nav
          aria-label="フッターナビゲーション"
          className="col-span-12 grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3"
        >
          <div>
            <p className="latin mb-4 text-mist">Studio</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-signal-light">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="latin mb-4 text-mist">Works</p>
            <ul className="space-y-3">
              <li>
                <Link href="/works/" className="hover:text-signal-light">
                  制作サンプル一覧
                </Link>
              </li>
              {works.map((w) => (
                <li key={w.slug}>
                  <Link href={`/works/${w.slug}/`} className="hover:text-signal-light">
                    {w.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="latin mb-4 text-mist">Contact</p>
            <ul className="space-y-3">
              <li>
                <Link href="/contact/" className="hover:text-signal-light">
                  お問い合わせ先
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-signal-light">
                  プライバシーポリシー
                </Link>
              </li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener" className="hover:text-signal-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-2 border-t border-rule-dark py-6 text-xs text-mist md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>掲載している制作事例は、すべて架空店舗を想定した自主制作のサンプルです。</p>
        </div>
      </div>
    </footer>
  );
}
