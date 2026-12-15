"use client";

import Link from "next/link";
import HomeAdoption from "./HomeAdoption";
import HomeExamples from "./HomeExamples";
import HomeFaq, { homeFaqItems } from "./HomeFaq";
import HomeIntegrations from "./HomeIntegrations";
import HomeModules from "./HomeModules";
import LandingCallToAction from "./LandingCallToAction";
import LandingFooter from "./LandingFooter";
import LandingFounder from "./LandingFounder";
import LandingHeader from "./LandingHeader";
import LandingIntro from "./LandingIntro";
import QuoteEstimate from "./QuoteEstimate";
import FundingSupport from "../FundingSupport";
import Seo from "../../Seo";
import { useLang, useT } from "../../../lib/i18n/context";
import { PROBLEM_LANDINGS, problemLandingBySlug } from "../../../lib/problemLandings";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  personJsonLd,
  professionalServiceJsonLd,
  websiteJsonLd,
} from "../../../lib/seo";

export default function ProblemLandingView({ slug }: { slug: string }) {
  const t = useT();
  const { lang } = useLang();
  const landing = problemLandingBySlug(slug);
  if (!landing) return null;

  const copy = landing[lang];
  const faqs = homeFaqItems(t);
  const path = `/lp/${landing.slug}`;
  const switchLabel = lang === "en" ? "Choose the problem" : "Scegli il problema";

  return (
    <>
      <Seo
        title={copy.seoTitle}
        description={copy.seoDescription}
        ogTitle={`${copy.title1} ${copy.title2}`}
        ogDescription={copy.seoDescription}
        path={path}
        noindex
        jsonLd={[
          websiteJsonLd,
          professionalServiceJsonLd,
          personJsonLd,
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: copy.crumb, path },
          ]),
        ]}
      />

      <main className="min-h-screen bg-paper font-sans" lang={lang}>
        <LandingHeader whatsappTopic={landing.whatsappTopic} />
        <LandingIntro
          title1={copy.title1}
          title2={copy.title2}
          strip={copy.strip}
          scene={landing.scene}
          whatsappTopic={landing.whatsappTopic}
        />
        <nav aria-label={switchLabel} className="section-farm pb-2">
          <p className="text-[13px] font-medium text-ink-soft">{switchLabel}</p>
          <ul className="mt-3 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[15px] font-medium">
            {PROBLEM_LANDINGS.map((item) => {
              const current = item.slug === landing.slug;
              return (
                <li key={item.slug}>
                  {current ? (
                    <span aria-current="page" className="text-ink">
                      {item[lang].label}
                    </span>
                  ) : (
                    <Link
                      href={`/lp/${item.slug}`}
                      className="text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                    >
                      {item[lang].label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <QuoteEstimate problem={landing.problem} />
        <HomeExamples />
        <HomeAdoption />
        <HomeModules />
        <HomeIntegrations />
        <HomeFaq />
        <LandingCallToAction />
        <FundingSupport ctaHref="#contatti" ctaLabel={t("home.hero.cta")} />
        <LandingFounder />
        <LandingFooter />
      </main>
    </>
  );
}
