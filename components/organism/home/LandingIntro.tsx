"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useT } from "../../../lib/i18n/context";
import { Reveal } from "../../atoms/Reveal";
import { AgentMock, MockStage, PreventiviMock } from "../productMocks";
import type { WhatsappTopic } from "../../../lib/contact";
import { EmailTextLink, WhatsappFilledLink } from "./LandingEntry";
import WhatsappIntentForm from "./WhatsappIntentForm";

type Props = {
  title1: string;
  title2: string;
  strip: readonly string[];
  scene: "documents" | "quotes";
  whatsappTopic?: WhatsappTopic;
};

export default function Intro({ title1, title2, strip, scene, whatsappTopic = "generic" }: Props) {
  const t = useT();
  const router = useRouter();
  const quotes = scene === "quotes" || router.query.caso === "preventivi";
  const [emailOpen, setEmailOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#contatti") setEmailOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section id="top" className="section-farm pb-16 pt-16 sm:pb-24 sm:pt-24 lg:pt-28">
      <Reveal
        as="h1"
        delay={0.08}
        className="max-w-[12em] font-sans font-medium leading-[0.98] tracking-[-0.05em] text-ink [font-size:clamp(36px,7vw,84px)] [text-wrap:balance]"
      >
        {title1}
        <span className="mt-1 block text-accent">{title2}</span>
      </Reveal>
      <Reveal delay={0.16} className="mt-6">
        <ul className="flex flex-col gap-2 text-[14px] font-medium text-ink sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
          {strip.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.2} className="mt-8">
        <div className="overflow-hidden rounded-3xl border border-hairline-strong">
          <div className="h-[400px] sm:h-[420px] lg:h-[520px]">
            <MockStage variant="mist" badge={t("mock.working")}>
              {quotes ? <PreventiviMock /> : <AgentMock compact />}
            </MockStage>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.24} className="mt-10">
        <WhatsappFilledLink position="hero" topic={whatsappTopic} />
        <div className="mt-4">
          <EmailTextLink id="contatti" onOpen={() => setEmailOpen(true)} />
        </div>
        {emailOpen ? (
          <div className="mt-6">
            <WhatsappIntentForm />
          </div>
        ) : null}
      </Reveal>
      <Reveal delay={0.28} className="mt-4">
        <Link
          href="#integrazioni"
          className="text-[14px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {t("home.hero.secondary")}
        </Link>
      </Reveal>
    </section>
  );
}
