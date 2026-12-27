// Toddler shoe negotiation: specific scene, unexpected turn, one line.
// Sixteen candidates were written and compared this round; this one landed fastest.
// Edit alpha this session: hook kept, wording tightened under 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Sorry I'm late — my toddler hid one shoe, then wore the other one as a hat to negotiate." + "\n");
// Edit beta this session: final line locked at 88 characters.
