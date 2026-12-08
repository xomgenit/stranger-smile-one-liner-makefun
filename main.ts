// One sentence that makes a stranger smile — a thank-you to a dog owner,
// written for make.fun. The program prints one warm line and saves it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const opener = "Your dog just taught me more about joy in ten seconds";
const middle = " than my last three meetings combined — thank you";
const closer = " for sharing him with this street.";

const line = opener + middle + closer;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
