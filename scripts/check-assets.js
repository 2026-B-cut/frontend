/* global __dirname */
const { readFileSync, readdirSync } = require('node:fs');
const { join, relative } = require('node:path');
const ts = require('typescript');
const { expo } = require('../app.json');

const root = join(__dirname, '..');
const registered = new Set();
const files = new Set();

// Windows에서도 파일명 대소문자 차이를 확인합니다.
for (const dir of ['assets', 'public']) {
  for (const entry of readdirSync(join(root, dir), { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = relative(root, join(entry.parentPath, entry.name));
    files.add(file.replaceAll('\\', '/'));
  }
}

function register(path, source) {
  const file = path?.replace(/^[@.]\//, '');
  if (!files.has(file)) {
    console.error(source + '에서 참조한 파일을 찾을 수 없습니다. ' + path);
    process.exitCode = 1;
    return;
  }
  registered.add(file);
}

for (const file of ['constants/design/icons.ts', 'constants/design/images.ts']) {
  const code = readFileSync(join(root, file), 'utf8');
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest);

  function visit(node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'require') {
      const [arg] = node.arguments;
      if (!arg || !ts.isStringLiteral(arg)) {
        console.error(file + '에서 require에 정적 경로를 사용하세요.');
        process.exitCode = 1;
        return;
      }
      register(arg.text, file);
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
}

register(expo.icon, 'app.json');
register(expo.web.favicon, 'app.json');
const splash = expo.plugins.find((plugin) => plugin[0] === 'expo-splash-screen');
register(splash?.[1]?.image, 'app.json');

for (const file of files) {
  if (/^assets\/.*\.(png|svg|webp|jpe?g)$/i.test(file) && !registered.has(file)) {
    console.warn('등록되지 않은 이미지를 확인하세요. ' + file);
  }
}

if (!process.exitCode) console.log('이미지 경로 검사 통과 (' + registered.size + '개)');
