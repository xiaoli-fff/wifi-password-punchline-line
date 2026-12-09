// Wi-Fi Password Punchline Sprint (Node 22, standard library only):
// writes one line of comedy about Wi-Fi passwords to /output/entry.txt.
//
// The joke: I ask the router to pick an unguessable password, and it
// "helps" by emailing the new password to my entire contact list —
// the security device defeats its own security out of helpfulness.
// Victim: me (and my contact list). New event: the router emails it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "I asked the router to pick a password nobody could guess, and it emailed the new one to my entire contact list to 'help me remember'.";

class EntryValidator {
  private readonly rules: Array<(text: string) => string | null> = [
    (text) =>
      text.length < 1 || text.length > MAX_CHARS
        ? `entry must be between 1 and ${MAX_CHARS} characters`
        : null,
    (text) =>
      text.trim().length === 0 ? "entry must not be only whitespace" : null,
    (text) =>
      // eslint-disable-next-line no-control-regex
      /[\u0000-\u001f\u007f]/.test(text)
        ? "entry must not contain control characters"
        : null,
  ];

  validate(text: string): void {
    for (const rule of this.rules) {
      const problem = rule(text);
      if (problem) {
        throw new Error(problem);
      }
    }
  }
}

function writeEntry(text: string, outDir: string): void {
  new EntryValidator().validate(text);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

writeEntry(LINE, process.env.OUTPUT_DIR ?? "/output");
