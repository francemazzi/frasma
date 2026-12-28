"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLang, useT } from "../../../lib/i18n/context";

const NAV = [
  { href: "/servizi", key: "header.nav.services" },
  { href: "#casi-studio", key: "header.nav.cases" },
  { href: "#metodo", key: "header.nav.method" },
] as const;

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex text-[15px] font-medium">
      {(["it", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={code === "it" ? "Italiano" : "English"}
          className={`min-h-[44px] min-w-[40px] transition-colors duration-150 hover:text-ink ${
            lang === code ? "text-ink underline decoration-1 underline-offset-[6px]" : "text-ink-muted"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // The hero already carries the same action, so the header repeats it only
  // once that button has scrolled away.
  useEffect(() => {
    const cta = document.getElementById("hero-cta");
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-paper-2">
      <nav aria-label="Frasma" className="he-wrap flex items-center justify-between py-3">
        <Link href="/" className="flex min-h-[44px] items-center gap-3">
          <Image src="/logo-frasma.png" alt="" width={36} height={36} priority className="h-9 w-9 rounded-full object-cover" />
          <span className="text-[21px] font-medium leading-none tracking-[-0.03em] text-ink">
            Fr<span className="text-accent">asma</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex list-none gap-7 text-[16px] font-medium text-ink-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent">
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <LangSwitch />
          <Link
            href="/raccontami"
            className={`he-btn he-btn-ink !min-h-[44px] !px-4 ${pastHero ? "" : "!hidden"}`}
          >
            {t("hero.cta")}
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="he-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex min-h-[44px] items-center gap-2 px-2 text-[16px] font-medium text-ink md:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          {t(open ? "header.menuClose" : "header.menu")}
        </button>
      </nav>

      <div id="he-menu" hidden={!open} className="absolute inset-x-0 top-full border-b border-ink/[0.15] bg-paper-2 md:hidden">
        <div className="he-wrap pb-6">
          <ul className="list-none text-[22px] font-medium tracking-[-0.02em] text-ink">
            {NAV.map((item) => (
              <li key={item.href} className="border-t border-ink/10">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-4">
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/raccontami" className="he-btn he-btn-ink mb-5 mt-1 w-full">
            {t("hero.cta")}
          </Link>
          <div className="-ml-2 border-t border-ink/10 pt-3">
            <LangSwitch />
          </div>
        </div>
      </div>
    </header>
  );
}
