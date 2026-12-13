"use client";

import { trackWhatsappClick, type WhatsappPosition } from "../../../lib/analytics/events";
import { whatsappHref, type WhatsappTopic } from "../../../lib/contact";
import { useLang, useT } from "../../../lib/i18n/context";

const emailClass =
  "inline-block text-[14px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function WhatsappFilledLink({
  position,
  className = "btn-ink",
  topic = "generic",
}: {
  position: WhatsappPosition;
  className?: string;
  topic?: WhatsappTopic;
}) {
  const t = useT();
  const { lang } = useLang();

  return (
    <a
      href={whatsappHref(lang, topic)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick(position)}
      data-cta-id={`whatsapp-${position}`}
      className={className}
    >
      {t("home.entry.whatsapp")}
    </a>
  );
}

export function EmailTextLink({
  id,
  onOpen,
}: {
  id?: string;
  onOpen?: () => void;
}) {
  const t = useT();

  return (
    <a id={id} href="#contatti" onClick={onOpen} className={emailClass}>
      {t("home.entry.email")}
    </a>
  );
}
