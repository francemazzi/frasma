"use client";

import { useT } from "../../lib/i18n/context";
import { Reveal, RevealGroup, RevealItem } from "../atoms/Reveal";
import { McpClientMark, type McpClientId } from "./mcp-client-marks";

const CLIENTS: readonly { id: McpClientId; name: string; detailKey: string }[] = [
  { id: "cursor", name: "Cursor", detailKey: "mcpBoard.cursor" },
  { id: "claude", name: "Claude", detailKey: "mcpBoard.claude" },
  { id: "chatgpt", name: "ChatGPT", detailKey: "mcpBoard.chatgpt" },
  { id: "grok", name: "Grok", detailKey: "mcpBoard.grok" },
];

const GUIDE_URL = "https://app.frasma.org/mcp";

export default function SameBoard() {
  const t = useT();

  return (
    <section id="stesso-kanban" className="ed-section" aria-labelledby="mcp-board-title">
      <div className="section-farm">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="ed-kicker">{t("mcpBoard.eyebrow")}</div>
          <h2
            id="mcp-board-title"
            className="font-sans font-medium leading-[1.08] tracking-[-0.045em] text-ink [font-size:clamp(28px,3.6vw,42px)]"
          >
            {t("mcpBoard.title")}
          </h2>
          <p className="ed-intro mx-auto mt-5">{t("mcpBoard.body")}</p>
        </Reveal>

        <RevealGroup
          as="ul"
          stagger={0.08}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {CLIENTS.map((client, index) => (
            <RevealItem
              as="li"
              key={client.id}
              index={index}
              className="flex items-center gap-4 rounded-2xl border border-hairline-strong bg-paper-2 px-5 py-4"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-950 shadow-sm ring-1 ring-black/10">
                <McpClientMark client={client.id} />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-[17px] font-medium leading-tight tracking-[-0.03em] text-ink">
                  {client.name}
                </span>
                <span className="mt-1 block text-[14px] leading-snug text-ink-soft">
                  {t(client.detailKey)}
                </span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-8 text-center">
          <a
            href={GUIDE_URL}
            className="text-[14px] font-medium text-accent underline decoration-accent/40 underline-offset-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("mcpBoard.link")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
