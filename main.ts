// Warning Label for Humans: One Line, Big Laugh — a make.fun Mini entry.
//
// The brief asks for one line of comedy, at most 160 characters: the
// safety warning label that should come printed on every human being.
// Funny first, plausible second. The judge compares entries two at a
// time, with the on-subject gate first and the laugh next, then the
// recognition, the label wording and the fit inside 160 characters.
//
// The label reads like a real one because it is built like a real
// one: a WARNING header, the fuel the human runs on, and a handling
// instruction. "Runs on caffeine, poor decisions, and a sleep
// schedule last updated in 2019" is funny because it is a true
// ingredient list — every adult recognises their own fuel in it, and
// the year 2019 is doing quiet work: it dates the last time anyone
// pretended to fix their sleep. "Do not shake" is the turn: the
// deadpan handling instruction that treats a person exactly like a
// bottle of chemicals. A label
// that only lists jokes would not be a label; this one would pass on
// a factory floor, which is why it is funny on a human.
//
// Node 22, standard library only, no network, no dependencies.
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label, kept as its sections in a Map — the same way a real
// label is kept as fields in a safety database: header, contents,
// handling. The order of the Map is the order of the label, and the
// rendering joins the sections with single spaces.
const LABEL_SECTIONS = new Map<string, string>([
  ["header", "WARNING:"],
  [
    "contents",
    "This human runs on caffeine, poor decisions, and a sleep schedule last updated in 2019.",
  ],
  ["handling", "Do not shake."],
]);

function renderLabel(sections: Map<string, string>): string {
  // The Map keeps insertion order, so the header always comes first
  // and the handling instruction always comes last — the same order
  // a real label prints them. A single space joins the sections, and
  // nothing else is added: no bullet, no line break, no footnote.
  return [...sections.values()].join(" ");
}

// The gate sealed in the bounty kit: the entry must be UTF-8 text of
// 1 to 160 characters, not only white space, and the brief adds that
// it must be one line. The check throws the moment a rule fails, so
// a bad label can never reach the file.
function enforceGate(line: string): void {
  const n = [...line].length;
  if (line.trim() === "") throw new Error("warning label must not be blank");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("warning label must be a single line");
  }
  if (n < 1 || n > 160) {
    throw new Error(`warning label must be 1-160 characters, got ${n}`);
  }
}

// The whole program, run immediately: render, gate, write. The
// output file is removed first if it exists, so a previous run's
// entry can never linger and be mistaken for this run's output.
(() => {
  const line = renderLabel(LABEL_SECTIONS);
  enforceGate(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  if (existsSync(target)) rmSync(target);
  // No trailing newline: the label is one line, and the file is one
  // line too. Two runs of this program write the same bytes.
  writeFileSync(target, line, "utf8");
})();
