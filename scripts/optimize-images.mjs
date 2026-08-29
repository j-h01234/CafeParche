import sharp from 'sharp';
import { readdirSync } from 'fs';
import path from 'path';

const dir = 'public/images';
for (const file of readdirSync(dir)) {
  if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;
  const input = path.join(dir, file);
  await sharp(input)
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 75 })
    .toFile(input.replace(/\.(jpg|jpeg|png)$/i, '-optimized.jpg'));
}
