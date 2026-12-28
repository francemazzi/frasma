"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang, useT } from "../../../lib/i18n/context";
import { CONTACT, PHONE_HREF } from "../../../lib/contact";
import ProcessAssessment from "../ProcessAssessment";
import CaseList from "./CaseList";
import ProductPrototype from "./ProductPrototype";
import {
  FUNDING_GUIDE_HREFS,
  HOME_FUNDING,
  HOME_MORE_SERVICES,
  HOME_PROBLEMS,
  TICKETING_HREF,
  WIKI_HREF,
} from "./homeServices";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

const SYSTEMS = [
  "Zucchetti", "TeamSystem", "Mago", "Arca", "eSolver", "Gesco", "Mexal",
  "Odoo", "SAP", "Business Central", "AutoCAD", "Inventor",
];

const INLINE_LINK =
  "text-accent underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink";

export default function EssentialHome() {
  const t = useT();
  const { lang } = useLang();
  const more = HOME_MORE_SERVICES[lang];
  const funding = HOME_FUNDING[lang];

  return (
    <div className="he bg-paper-2 font-sans text-ink">
      <SiteHeader />
      <main>
        <section className="he-wrap pb-20 pt-12 sm:pb-28 sm:pt-20">
          <h1 className="text-[clamp(42px,6.2vw,80px)] font-medium leading-[1.02] tracking-[-0.04em]">
            <span className="block [text-wrap:balance]">
              {t("hero.title1")} {t("hero.titleEm")}
            </span>
            <span className="block">{t("hero.title2")}</span>
          </h1>
          <div className="mt-7 flex flex-col items-start gap-7">
            <p className="max-w-[60ch] font-reading text-[19px] leading-[1.55] text-ink-2 [text-wrap:pretty] sm:text-[21px]">
              {lang === "it"
                ? "Lavoriamo con aziende manifatturiere e alimentari. Leggiamo bolle, ordini, email e PDF, controlliamo i dati e li inseriamo nel gestionale che usi già. Una persona del tuo team approva."
                : "We work with manufacturing and food companies. We read delivery notes, orders, email and PDFs, check the data and enter it into the business software you already use. Someone on your team approves."}
            </p>
            <Link id="hero-cta" href="/raccontami" className="he-btn he-btn-ink">
              {t("hero.cta")}
            </Link>
          </div>
          <div id="come-funziona" className="mt-12 scroll-mt-24 sm:mt-14">
            <ProductPrototype />
          </div>
        </section>

        <section id="problemi" className="he-wrap he-split py-20 sm:py-28">
          <div>
            <h2 className="he-h2">{t("qualify.title")}</h2>
            <p className="he-lead mt-5">{t("qualify.subtitle")}</p>
          </div>
          <div>
            <ul className="list-none border-t border-ink/[0.15]">
              {HOME_PROBLEMS.map((item) => (
                <li key={item.key} className="border-b border-ink/[0.15] py-6">
                  <h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[23px]">
                    {t(`${item.key}.title`)}
                  </h3>
                  <p className="mt-2 max-w-[58ch] font-reading text-[17px] leading-[1.6] text-ink-muted">
                    {t(`${item.key}.desc`)}
                  </p>
                  <Link href={item.href} className="he-link mt-2">
                    {item.link[lang]}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-[58ch] font-reading text-[17px] leading-[1.6] text-ink-muted">
              {more.before}
              <Link href={TICKETING_HREF} className={INLINE_LINK}>{more.ticketing}</Link>
              {more.between}
              <Link href={WIKI_HREF} className={INLINE_LINK}>{more.wiki}</Link>.
            </p>
          </div>
        </section>

        <section id="sistemi" className="bg-paper-3 py-20 sm:py-32">
          <div className="he-wrap">
            <h2 className="he-h2 max-w-[22ch]">{t("integrations.title")}</h2>
            <ul
              aria-label={t("integrations.railLabel")}
              className="mt-10 flex list-none flex-wrap gap-x-[0.7em] gap-y-1 text-[clamp(27px,4.3vw,58px)] font-medium leading-[1.2] tracking-[-0.035em] text-accent"
            >
              {SYSTEMS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <p className="he-lead mt-10">
              {lang === "it"
                ? "Prepariamo i dati nel formato che il tuo programma accetta, con validazione prima della scrittura."
                : "We prepare the data in the format your software accepts, with validation before writing."}
            </p>
          </div>
        </section>

        <section id="casi-studio" className="he-wrap scroll-mt-16 py-20 sm:py-32">
          <h2 className="he-h2 mb-10 sm:mb-14">{t("results.title")}</h2>
          <CaseList />
        </section>

        <section id="metodo" className="he-wrap scroll-mt-16 py-20 sm:py-28">
          <h2 className="he-h2">{t("how.title")}</h2>
          <p className="he-lead mt-5">{t("how.subtitle")}</p>
          <ol className="mt-12 grid list-none gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {[1, 2, 3, 4].map((n) => (
              <li key={n}>
                <h3 className="text-[21px] font-medium tracking-[-0.02em]">
                  <span className="mr-2 text-accent">{n}</span>
                  {t(`how.title${n}`)}
                </h3>
                <p className="mt-3 max-w-[46ch] font-reading text-[17px] leading-[1.6] text-ink-muted [text-wrap:pretty]">
                  {t(`how.desc${n}`)}
                </p>
              </li>
            ))}
          </ol>
          <p className="he-lead mt-12">
            <strong className="font-sans font-medium text-ink">{t("continuity.item3.title")}.</strong>{" "}
            {t("continuity.item3.desc")}
          </p>
        </section>

        <section id="chi" className="he-wrap grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="relative aspect-square w-full max-w-[460px] overflow-hidden rounded-2xl bg-paper-3">
            <Image
              src="/image/use_case/francesco-mazzi.jpg"
              alt={t("founder.title")}
              fill
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="he-h2">{t("founder.note")}</h2>
            <p className="he-lead mt-6">{t("founder.bio1")}</p>
          </div>
        </section>

        <section id="finanza-agevolata" className="he-wrap pb-20 pt-10 sm:pb-28">
          <div className="flex flex-col items-start gap-6 border-t border-ink/[0.15] pt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <div>
              <h2 className="text-[23px] font-medium leading-[1.25] tracking-[-0.02em]">{t("funding.title")}</h2>
              <p className="mt-2 max-w-[62ch] font-reading text-[17px] leading-[1.6] text-ink-muted">
                {t("funding.desc")}
              </p>
              <p className="mt-3 max-w-[62ch] font-reading text-[17px] leading-[1.6] text-ink-muted">
                {funding.before}
                <Link href={FUNDING_GUIDE_HREFS[0]} className={INLINE_LINK}>{funding.guides[0]}</Link>
                {funding.between}
                <Link href={FUNDING_GUIDE_HREFS[1]} className={INLINE_LINK}>{funding.guides[1]}</Link>.
              </p>
            </div>
            <div className="he-assess shrink-0">
              <ProcessAssessment textButton={t("funding.cta")} />
            </div>
          </div>
        </section>

        <section id="contact" className="bg-accent-2 py-24 text-paper sm:py-36">
          <div id="contatti" className="he-wrap scroll-mt-32">
            <h2 className="max-w-[20ch] text-[clamp(36px,5.4vw,70px)] font-medium leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">
              {t("cta.title1")} {t("cta.titleEm")}
              {t("cta.title2")}
            </h2>
            <p className="mt-6 max-w-[54ch] font-reading text-[19px] leading-[1.55] text-[#ECE6F0] sm:text-[21px]">
              {t("cta.desc")}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/raccontami" className="he-btn he-btn-paper">
                {t("cta.button")}
              </Link>
              <p className="text-[16px] text-[#ECE6F0]">
                {t("contact.callMe")}{" "}
                <a href={PHONE_HREF} className="whitespace-nowrap font-medium text-paper underline decoration-1 underline-offset-4">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
