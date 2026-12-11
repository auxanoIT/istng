import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) throw new Error('Pass the directory containing the downloaded original photographs.');
const destination = path.resolve('public/image/case-studies/integrated/austin');
await fs.mkdir(destination, { recursive: true });
const manifest = [];
for (const name of (await fs.readdir(source)).filter(name => /\.jpe?g$/i.test(name))) {
  const input = path.join(source, name);
  const outputName = name.replace(/\.jpg\.jpeg$/i, '').replace(/-original$/, '') + '.webp';
  const output = path.join(destination, outputName);
  const info = await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(output);
  manifest.push({ source: name, output: '/image/case-studies/integrated/austin/' + outputName, sourceBytes: (await fs.stat(input)).size, bytes: info.size, width: info.width, height: info.height });
}
console.log(JSON.stringify(manifest, null, 2));
