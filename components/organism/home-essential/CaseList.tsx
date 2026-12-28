"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useT } from "../../../lib/i18n/context";

type HomeCase = {
  key: string;
  img: string;
  href: string;
  guide?: { href: string; key: string };
};

const CASES: readonly HomeCase[] = [
  {
    key: "case2",
    img: "/image/use_case/caso-02-lamiera.jpg",
    href: "/casi/documenti-erp-manifattura",
    guide: { href: "/blog/distinta-base-solidworks", key: "results.case2.guideSolidworksBom" },
  },
  { key: "case1", img: "/image/use_case/caso-01-alimentare.jpg", href: "/casi/procedure-alimentari" },
  { key: "case4", img: "/image/use_case/caso-03-cella-frigo.jpg", href: "/casi/manutenzione-impianti" },
  { key: "case3", img: "/image/use_case/caso-04-agricoltura.jpg", href: "/casi/operazioni-agri-food" },
];

export default function CaseList() {
  const t = useT();
  const baseId = useId();
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="relative hidden aspect-[3/4] self-start overflow-hidden rounded-2xl bg-paper-3 lg:block">
        {CASES.map((item, i) => (
          <Image
            key={item.key}
            src={item.img}
            alt={i === open ? t(`results.${item.key}.imgAlt`) : ""}
            aria-hidden={i !== open}
            fill
            sizes="460px"
            className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
              i === open ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="border-t border-ink/[0.15]">
        {CASES.map((item, i) => {
          const isOpen = i === open;
          const k = `results.${item.key}`;
          const post = t(`${k}.titlePost`);
          return (
            <div key={item.key} className="border-b border-ink/[0.15]">
              <h3 className="m-0">
                <button
                  type="button"
                  id={`${baseId}-b${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-p${i}`}
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-ink transition-colors duration-150 hover:text-accent sm:py-6 sm:text-[25px]"
                >
                  <span>
                    {t(`${k}.titlePre`)} {t(`${k}.titleEm`)}
                    {post ? ` ${post}` : ""}
                  </span>
                  {isOpen ? (
                    <Minus size={20} className="shrink-0 text-ink-muted" aria-hidden="true" />
                  ) : (
                    <Plus size={20} className="shrink-0 text-ink-muted" aria-hidden="true" />
                  )}
                </button>
              </h3>
              <div
                id={`${baseId}-p${i}`}
                role="region"
                aria-labelledby={`${baseId}-b${i}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-8">
                    <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-paper-3 lg:hidden">
                      <Image src={item.img} alt={t(`${k}.imgAlt`)} fill sizes="90vw" className="object-cover object-bottom" />
                    </div>
                    <p className="max-w-[56ch] font-reading text-[18px] leading-[1.6] text-ink-2">
                      <span className="font-sans text-[16px] font-medium">{t("results.beforeLabel")}:</span>{" "}
                      {t(`${k}.before`)}
                    </p>
                    <p className="mt-3 max-w-[56ch] font-reading text-[18px] leading-[1.6] text-ink">
                      <span className="font-sans text-[16px] font-medium">{t("results.afterLabel")}:</span>{" "}
                      {t(`${k}.after`)}
                    </p>
                    <p className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="whitespace-nowrap text-[30px] font-medium leading-none tracking-[-0.03em] text-ink">
                        {t(`${k}.m1n`)}
                      </span>
                      <span className="max-w-[44ch] text-[16px] leading-[1.45] text-ink-muted">{t(`${k}.m1l`)}</span>
                    </p>
                    <div className="mt-6 flex flex-col items-start gap-1">
                      <Link href={item.href} className="he-link">
                        {t("results.caseCta")}
                      </Link>
                      {item.guide ? (
                        <Link href={item.guide.href} className="he-link">
                          {t(item.guide.key)}
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
