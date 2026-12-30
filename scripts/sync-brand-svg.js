/* global __dirname */
// 정적 SVG는 TypeScript를 불러올 수 없어 data-brand로 표시한 색상만 동기화합니다.
const { readFileSync, readdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { Brand } = require('../constants/design/colors.ts');

const root = join(__dirname, '../assets');
const checkOnly = process.argv.includes('--check');

for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith('.svg')) continue;

  const path = join(root, file);
  const source = readFileSync(path, 'utf8');
  if (!source.includes('data-brand=')) continue;

  const updated = source.replace(/<[^<>]*\bdata-brand="(\d+)"[^<>]*>/g, (tag, shade) => {
    const paint = /\b(fill|stroke|stop-color)="#[\da-f]{6}"/gi;
    if (!Brand[shade] || tag.match(paint)?.length !== 1) {
      throw new Error(`Invalid brand color in ${file} (shade ${shade})`);
    }
    return tag.replace(paint, `$1="${Brand[shade]}"`);
  });

  if (updated !== source) {
    if (checkOnly) {
      console.error(`${file}의 브랜드 색상이 다릅니다. npm run colors:sync를 실행하세요.`);
      process.exitCode = 1;
      continue;
    }

    writeFileSync(path, updated);
    console.log(file);
  }
}
