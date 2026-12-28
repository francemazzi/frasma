"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLang, useT } from "../../lib/i18n/context";

const NAV = [
  { href: "/servizi", key: "header.nav.services" },
  { href: "/#casi-studio", key: "header.nav.cases" },
  { href: "/#metodo", key: "header.nav.method" },
] as const;

type Props = {
  /** Homepage: links stay on the page and the button waits for the hero one to scroll away. */
  home?: boolean;
  /** Off on the page the button leads to. */
  cta?: boolean;
};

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

/** Site header. It takes the background of the page it sits on. */
export default function Header({ home = false, cta = true }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const nav = NAV.map((item) => ({
    ...item,
    href: home ? item.href.replace("/#", "#") : item.href,
  }));
  // Inner pages may have no other call to action, so phones get the button too.
  const ctaOnPhone = cta && !home;

  // The hero already carries the same action, so the homepage header repeats it
  // only once that button has scrolled away.
  useEffect(() => {
    const heroCta = home ? document.getElementById("hero-cta") : null;
    if (!heroCta) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, [home]);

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
    <header className="he sticky top-0 z-50 bg-inherit">
      <nav
        aria-label="Frasma"
        className={`${home ? "he-wrap" : "section-farm"} flex items-center justify-between py-3`}
      >
        <Link href="/" aria-label="Frasma" className="flex min-h-[44px] items-center gap-3">
          <Image src="/logo-frasma.png" alt="" width={36} height={36} priority className="h-9 w-9 rounded-full object-cover" />
          <span
            className={`text-[21px] font-medium leading-none tracking-[-0.03em] text-ink ${
              ctaOnPhone ? "hidden sm:inline" : ""
            }`}
          >
            Fr<span className="text-accent">asma</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4 lg:gap-8">
          <ul className="hidden list-none gap-4 whitespace-nowrap text-[16px] font-medium text-ink-2 md:flex lg:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent">
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <LangSwitch />
          </div>
          {cta ? (
            <Link
              href="/raccontami"
              className={`he-btn he-btn-ink !min-h-[44px] !px-4 ${
                ctaOnPhone ? "!text-[15px] max-[339px]:!hidden md:!text-[16px]" : `max-md:!hidden ${pastHero ? "" : "!hidden"}`
              }`}
            >
              {t("hero.cta")}
            </Link>
          ) : null}

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="he-menu"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-2 text-[16px] font-medium text-ink md:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span className={ctaOnPhone ? "sr-only" : ""}>{t(open ? "header.menuClose" : "header.menu")}</span>
          </button>
        </div>
      </nav>

      <div id="he-menu" hidden={!open} className="absolute inset-x-0 top-full border-b border-ink/[0.15] bg-inherit md:hidden">
        <div className={`${home ? "he-wrap" : "section-farm"} pb-6`}>
          <ul className="list-none text-[22px] font-medium tracking-[-0.02em] text-ink">
            {nav.map((item) => (
              <li key={item.href} className="border-t border-ink/10">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-4">
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          {cta ? (
            <Link
              href="/raccontami"
              className={`he-btn he-btn-ink mb-5 mt-1 w-full ${ctaOnPhone ? "min-[340px]:!hidden" : ""}`}
            >
              {t("hero.cta")}
            </Link>
          ) : null}
          <div className="border-t border-ink/10 pt-3">
            <div className="-ml-2">
              <LangSwitch />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
