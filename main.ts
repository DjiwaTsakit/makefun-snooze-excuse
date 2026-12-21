// Funniest One-Line Excuse for Hitting Snooze
// Deterministic: no network, no clock, no randomness.
// Writes one sentence (1-200 chars) to /output/entry.txt.
//
// Candidate angles considered (humor > originality > clarity):
//  1. "Five more minutes — my dream just put me on hold and I refuse to
//     lose my place in line."
//  2. "I'm not snoozing you, alarm, I'm giving our relationship space —
//     five minutes of it."
//  3. "Alarm, we're in couples therapy because you never listen, so
//     listen now: five more minutes."
//  4. "I'm not running late, I'm arriving in installments — and this
//     first one is five more minutes in bed."
//  5. "I hit snooze to protect you from the version of me that wakes up
//     angry — five more minutes, and you're welcome."
//  6. "Five more minutes: yesterday-me booked this morning without
//     checking with the version of me who has to live it."
//  7. "My brain is still buffering at 144p; five more minutes for HD."
//  8. "Five more minutes — I was just promoted to CEO in my dream and
//     the board needs me."
//  9. "Alarm, if you loved me you'd lie about the time; five more
//     minutes."
// 10. "Five more minutes, my soul left the chat and hasn't rejoined yet."
//
// Winner logic: most snooze jokes blame the pillow, the dream or coffee.
// The loading-screen line blames nobody — it reports a system status,
// which is funnier because it is oddly true: waking up really does feel
// like software half-installed. The exact "12%" makes it specific and
// visual in one read, and the ask ("five more minutes") lands first so
// the judge never has to hunt for it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five more minutes, alarm: you caught me on the loading screen of becoming a person, and I'm only 12% installed.";

// Gate check: the sealed scorer accepts 1-200 characters of UTF-8 text.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
