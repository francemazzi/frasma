export type ProcessContactDraft = {
  name: string;
  clientEmail: string;
  company?: string;
  role?: string;
  process: string;
  systems?: string;
  volume?: string;
};

function filled(value?: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : "—";
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildProcessContactMessage(
  draft: ProcessContactDraft,
  lang: "it" | "en",
): { subject: string; text: string } {
  const company = filled(draft.company);
  const role = filled(draft.role);
  const systems = filled(draft.systems);
  const volume = filled(draft.volume);
  const who = draft.company?.trim()
    ? `${singleLine(draft.name)} — ${singleLine(draft.company)}`
    : singleLine(draft.name);

  if (lang === "en") {
    return {
      subject: `Process to assess — ${who}`,
      text: [
        `Hi Francesco, I'm ${draft.name.trim()}.`,
        `Email: ${draft.clientEmail.trim()}`,
        `Company: ${company}`,
        `Role: ${role}`,
        "",
        "Process and main issue",
        draft.process.trim(),
        "",
        "Current tools",
        systems,
        "",
        "Approximate volume",
        volume,
      ].join("\n"),
    };
  }

  return {
    subject: `Processo da valutare — ${who}`,
    text: [
      `Ciao Francesco, sono ${draft.name.trim()}.`,
      `Email: ${draft.clientEmail.trim()}`,
      `Azienda: ${company}`,
      `Ruolo: ${role}`,
      "",
      "Processo e problema principale",
      draft.process.trim(),
      "",
      "Strumenti attuali",
      systems,
      "",
      "Volume approssimativo",
      volume,
    ].join("\n"),
  };
}
