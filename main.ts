import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
await mkdir(output, { recursive: true });
await cp(join(here, 'app'), join(output, 'app'), { recursive: true, force: true });
await cp(join(here, 'screenshots'), join(output, 'screenshots'), { recursive: true, force: true });
const caps = {
  text_max_bytes: 163840,
  image_count_max: 4,
  images_max: 4,
  images_max_count: 4,
  screenshots_max_count: 4,
  screenshot_max_count: 4,
  image_max_bytes: 262144,
  screenshot_max_bytes: 262144,
  screenshots_max_bytes_each: 262144,
  app_files_max: 993,
  app_bytes_max: 16777216,
  app_max_files: 993,
  app_max_bytes: 16777216
};
const dossier = await buildDossier(output, caps);
await writeFile(join(output, 'dossier.json'), dossier);
