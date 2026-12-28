"use client";

import Link from "next/link";
import { useLang, useT } from "../../lib/i18n/context";
import ContactLinks from "../molecols/ContactLinks";

type Props = {
  /** Homepage: lines up with its wider column. */
  home?: boolean;
};

/** Site footer. The warm band separates it from the white inner pages. */
export default function Footer({ home = false }: Props) {
  const t = useT();
  const { lang } = useLang();
  const groups = [
    {
      title: lang === "it" ? "Sito" : "Site",
      links: [
        ["/servizi", t("footer.services")],
        ["/casi", t("footer.cases")],
        ["/manifattura", t("footer.manufacturing")],
        ["/blog", "Blog"],
      ],
    },
    {
      title: lang === "it" ? "Per chi sviluppa" : "For developers",
      links: [
        ["/for-agents", t("footer.forAgents")],
        ["https://app.frasma.org/mcp", lang === "it" ? "Kanban in Claude e ChatGPT" : "Kanban in Claude and ChatGPT"],
        ["https://github.com/francemazzi", "GitHub"],
        ["https://smithery.ai/servers/francemazzi/frasma", "Smithery"],
      ],
    },
    {
      title: lang === "it" ? "Altrove" : "Elsewhere",
      links: [
        ["https://www.linkedin.com/in/francesco-saverio-mazzi-1a76b4159/", "LinkedIn"],
        ["https://www.youtube.com/@frasmatech", "YouTube"],
        ["/privacy", t("footer.privacy")],
        ["/cookie-policy", t("footer.cookies")],
      ],
    },
  ];

  return (
    <footer className="he bg-paper-2 text-ink">
      <div className={`${home ? "he-wrap" : "section-farm"} py-14 sm:py-20`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <ContactLinks className="!flex-col !items-start !gap-3 !text-[16px] [&>span]:!text-ink-muted" />
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="mb-2 text-[15px] font-normal text-ink-muted">{group.title}</h2>
                <ul className="list-none text-[16px] text-ink">
                  {group.links.map(([href, label]) => {
                    const external = href.startsWith("http");
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="inline-block py-1.5 transition-colors duration-150 hover:text-accent"
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-14 text-[14px] text-ink-muted">{t("footer.info")}</p>
      </div>
    </footer>
  );
}
