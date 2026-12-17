import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry, my building's elevator trapped me with a neighbour's wedding speech; I escaped at the vows and I'm sprinting in now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
