import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';

const output = new URL('../dist/index.html', import.meta.url);
const outlet = '<!--app-html-->';
const template = await readFile(output, 'utf8');

if (!template.includes(outlet)) {
  throw new Error(`The built HTML is missing the ${outlet} placeholder.`);
}

await writeFile(output, template.replace(outlet, () => render()));
