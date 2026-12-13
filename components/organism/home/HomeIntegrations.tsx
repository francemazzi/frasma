"use client";

import { useT } from "../../../lib/i18n/context";
import { Reveal } from "../../atoms/Reveal";
import { IntegrationLogoRail } from "../IntegrationLogos";
import { EmailTextLink, WhatsappFilledLink } from "./LandingEntry";

export default function HomeIntegrations() {
  const t = useT();

  return (
    <section id="integrazioni" className="ed-section border-t border-hairline">
      <div className="section-farm">
        <Reveal className="max-w-3xl">
          <h2 className="ed-title">{t("home.integrations.title")}</h2>
          <p className="ed-intro mt-6">{t("home.integrations.text")}</p>
        </Reveal>
      </div>

      <div className="mt-10 sm:mt-12">
        <IntegrationLogoRail />
      </div>

      <div className="section-farm">
        <div className="mt-8 flex flex-col items-start gap-3">
          <WhatsappFilledLink position="cta" />
          <EmailTextLink />
        </div>
      </div>
    </section>
  );
}
