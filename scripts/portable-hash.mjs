import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import pkg from '../package.json' with { type: 'json' };

const name = `ShowDoCristao-Portable-${pkg.version}.exe`;
const hash = createHash('sha256');
for await (const chunk of createReadStream('release/' + name)) hash.update(chunk);
const sum = hash.digest('hex');
await writeFile(`release/${name}.sha256`, `${sum}  ${name}\n`);
console.log(`Portátil gerado em release/${name}\nSHA-256 ${sum}`);
