// The address a visitor types becomes the Reply-To of the notification, so it
// must be one plain mailbox. Commas, colons, brackets, quotes and stray dots
// have a meaning in a mail header: nodemailer rewrites or drops them, and the
// reply would reach someone else or nobody. Accented letters stay valid.

/** Characters RFC 5322 allows outside quotes, plus letters of any script. */
const ATOM = "[\\p{L}\\p{M}\\p{N}!#$%&'*+/=?^_`{|}~-]+";
/** Letters, digits and hyphens, with no hyphen at either end. */
const LABEL = "[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]*[\\p{L}\\p{M}\\p{N}])?";
/** At least two characters, starting with a letter: rules out IP addresses. */
const TOP_LEVEL = "\\p{L}[\\p{L}\\p{M}\\p{N}-]*[\\p{L}\\p{M}\\p{N}]";

const MAILBOX = new RegExp(
  `^${ATOM}(?:\\.${ATOM})*@(?:${LABEL}\\.)+${TOP_LEVEL}$`,
  "u",
);

export function isPlainMailbox(value: string): boolean {
  return MAILBOX.test(value);
}
