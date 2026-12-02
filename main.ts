import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — one line, 1 to 200 characters,
// spoken by the GPS itself at the moment it stops helping.
// Candidates drafted against the judge's brief:
// A) "Turn left in 200 metres. Or don't. You've ignored my last forty
//     suggestions, so I'm just narrating your choices now."
//    - Strong passive-aggressive voice, but the joke is one-note.
// B) "In 100 metres, make a U-turn. Not for the route. I just can't
//     watch you do this to us anymore."
//    - Short and punchy, pity angle, but less specific.
// C) Escalating field / river / wedding confession, ending with the
//    driver being handed the job: "You're the map now."
//    - Most specific, surprising turn, flat GPS opening, instant get.
// Pick: C — fresh wording, no stock recalculating / signal-loss lines,
// and the blame lands quietly on the person holding the device.
const LINE: string =
  "Continue straight for — you know what, I followed you into a field, a river, and a wedding I wasn't invited to. I'm done. You're the map now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
