import Link from "next/link";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { navItems } from "@/lib/data";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="AWARA home">
          <span className="grid size-10 place-items-center rounded-full bg-gold text-ink shadow-lg shadow-gold/20">
            <Sparkles size={18} />
          </span>
          <span className="text-lg font-black tracking-[0.28em] text-mist">AWARA</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-cloud transition hover:bg-white/10 hover:text-mist"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-mist px-5 py-3 text-sm font-bold text-ink shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-gold sm:flex"
          >
            Plan trip <ArrowUpRight size={16} />
          </Link>
          <details className="group relative lg:hidden">
            <summary
              className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/15 text-mist marker:hidden"
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </summary>
            <div className="glass absolute right-0 top-14 grid w-56 gap-1 rounded-3xl p-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-bold text-cloud transition hover:bg-white/10 hover:text-mist"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06070b] px-6 py-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="text-xl font-black tracking-[0.28em] text-mist">AWARA</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-cloud/70">
            Weather-led travel planning for hotels, cafes, routes, and stories.
            Built for travellers who want the next trip to feel inevitable.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-cloud/70 transition hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
