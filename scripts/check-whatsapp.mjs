// Fails the build if any WhatsApp link points to a number other than the salon's
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OFFICIAL = "5519998917724";
const pattern = /(?:wa\.me\/|phone=|(?:phoneNumber|PHONE):?\s*=?\s*["'])(\d+)/g;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (/\.(jsx?|tsx?)$/.test(name)) yield path;
  }
}

const wrong = [];
let found = 0;
for (const file of files("src")) {
  for (const [, number] of readFileSync(file, "utf8").matchAll(pattern)) {
    found++;
    if (number !== OFFICIAL) wrong.push(`${file}: ${number}`);
  }
}

if (found === 0) {
  console.error("Nenhum link de WhatsApp encontrado em src/");
  process.exit(1);
}
if (wrong.length) {
  console.error(`Número de WhatsApp diferente de ${OFFICIAL}:\n${wrong.join("\n")}`);
  process.exit(1);
}
console.log(`${found} links de WhatsApp conferidos, todos com ${OFFICIAL}`);
