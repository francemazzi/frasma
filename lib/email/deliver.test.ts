import { createServer, type AddressInfo, type Server, type Socket } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildNotificationFromAddress, deliverNotificationEmail } from "./deliver";

type Session = { commands: string[]; user?: string; raw: string };

/** A minimal SMTP server on 127.0.0.1, so no message leaves the machine. */
function startSmtpServer(options: { rejectAuth?: boolean } = {}) {
  const session: Session = { commands: [], raw: "" };
  const sockets = new Set<Socket>();
  const server: Server = createServer((socket) => {
    sockets.add(socket);
    let buffer = "";
    let readingData = false;
    const reply = (line: string) => socket.write(`${line}\r\n`);
    reply("220 fake ESMTP");
    socket.on("error", () => undefined);
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      for (;;) {
        const terminator = readingData ? "\r\n.\r\n" : "\r\n";
        const end = buffer.indexOf(terminator);
        if (end < 0) return;
        const line = buffer.slice(0, end);
        buffer = buffer.slice(end + terminator.length);
        if (readingData) {
          session.raw = line;
          readingData = false;
          reply("250 queued");
          continue;
        }
        const verb = line.split(" ")[0].toUpperCase();
        if (verb === "AUTH") {
          const [, user] = Buffer.from(line.split(" ")[2], "base64").toString().split("\0");
          session.user = user;
          reply(options.rejectAuth ? "535 bad credentials" : "235 ok");
          continue;
        }
        session.commands.push(line);
        if (verb === "EHLO") reply("250-fake\r\n250 AUTH PLAIN");
        else if (verb === "DATA") {
          readingData = true;
          reply("354 go");
        } else if (verb === "QUIT") {
          reply("221 bye");
          socket.end();
        } else reply("250 ok");
      }
    });
  });
  return new Promise<{ port: number; session: Session; close: () => Promise<void> }>(
    (resolve) => {
      server.listen(0, "127.0.0.1", () => {
        resolve({
          port: (server.address() as AddressInfo).port,
          session,
          close: () =>
            new Promise((done) => {
              for (const socket of sockets) socket.destroy();
              server.close(() => done());
            }),
        });
      });
    },
  );
}

const message = {
  to: "notifiche@example.com",
  from: "Frasma <sito@example.com>",
  replyTo: "anna.rossi+ddt@bianchi.example",
  subject: "Richiesta landing — Officina Bianchi",
  text: "Nome: Anna\nEmail: anna.rossi+ddt@bianchi.example",
};

describe("deliverNotificationEmail", () => {
  const fetchMock = vi.fn();
  let smtp: Awaited<ReturnType<typeof startSmtpServer>> | undefined;

  function useSmtp(port: number) {
    vi.stubEnv("SMTP_HOST", "127.0.0.1");
    vi.stubEnv("SMTP_PORT", String(port));
    vi.stubEnv("SMTP_USER", "utente@example.com");
    vi.stubEnv("SMTP_PASS", "password-di-prova");
    vi.stubEnv("SMTP_SECURE", "false");
  }

  beforeEach(() => {
    for (const name of [
      "SMTP_HOST",
      "SMTP_PORT",
      "SMTP_USER",
      "SMTP_PASS",
      "SMTP_SECURE",
      "RESEND_API_KEY",
      "MEETING_FROM_EMAIL",
      "MEETING_FROM_NAME",
    ]) {
      vi.stubEnv(name, "");
    }
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(async () => {
    await smtp?.close();
    smtp = undefined;
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends through SMTP with the visitor as Reply-To", async () => {
    smtp = await startSmtpServer();
    useSmtp(smtp.port);
    vi.stubEnv("MEETING_FROM_EMAIL", "sito@example.com");

    await deliverNotificationEmail({ ...message, from: buildNotificationFromAddress() });

    const { commands, raw, user } = smtp.session;
    expect(user).toBe("utente@example.com");
    expect(commands).toContain("MAIL FROM:<sito@example.com>");
    expect(commands.filter((line) => line.startsWith("RCPT TO"))).toEqual([
      "RCPT TO:<notifiche@example.com>",
    ]);
    expect(raw).toContain("From: Frasma <sito@example.com>\r\n");
    expect(raw).toContain("Reply-To: anna.rossi+ddt@bianchi.example\r\n");
    expect(raw).toContain("Nome: Anna\r\nEmail: anna.rossi+ddt@bianchi.example");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails without falling back to Resend when SMTP refuses the login", async () => {
    smtp = await startSmtpServer({ rejectAuth: true });
    useSmtp(smtp.port);
    vi.stubEnv("RESEND_API_KEY", "chiave-di-prova");

    await expect(deliverNotificationEmail(message)).rejects.toMatchObject({ code: "EAUTH" });
    expect(smtp.session.raw).toBe("");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses Resend when SMTP is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "chiave-di-prova");
    fetchMock.mockResolvedValue({ ok: true });

    await deliverNotificationEmail(message);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(JSON.parse(init.body)).toMatchObject({
      to: ["notifiche@example.com"],
      reply_to: "anna.rossi+ddt@bianchi.example",
    });
  });
});
