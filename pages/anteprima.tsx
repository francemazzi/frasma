import { Source_Serif_4 } from "next/font/google";
import Seo from "../components/Seo";
import EssentialHome from "../components/organism/home-essential/EssentialHome";
import { HOME_SERVICE_IDS } from "../components/organism/home-essential/homeServices";
import { useLang, useT } from "../lib/i18n/context";
import {
  breadcrumbJsonLd,
  personJsonLd,
  professionalServiceJsonLd,
  serviceOfferCatalogJsonLd,
  websiteJsonLd,
} from "../lib/seo";

const reading = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-reading",
  display: "swap",
});

/** Design proposal for the homepage. Not indexed; the live home stays in index.tsx. */
export default function AnteprimaHome() {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className={reading.variable}>
      <Seo
        title={t("meta.title")}
        description={t("meta.description")}
        path="/anteprima"
        noindex
        jsonLd={[
          websiteJsonLd,
          professionalServiceJsonLd,
          personJsonLd,
          serviceOfferCatalogJsonLd(lang, HOME_SERVICE_IDS),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />
      <EssentialHome />
    </div>
  );
}
