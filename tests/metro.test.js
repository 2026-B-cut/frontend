const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');
const { test } = require('node:test');

const fromExpo = createRequire(require.resolve('@expo/metro/package.json'));

test('파일 변경 감지에 쓰는 Metro 패키지가 Expo 지정 버전과 일치한다', () => {
  const { dependencies } = fromExpo('@expo/metro/package.json');
  for (const [name, expected] of Object.entries(dependencies)) {
    const { version } = fromExpo(`${name}/package.json`);
    assert.equal(version, expected, `${name} 버전을 확인하세요`);
  }
});

test('Metro가 경로와 버퍼에서 같은 이미지 크기를 읽는다', async () => {
  const { getAssetData, getAssetSize } = fromExpo('metro/private/Assets');
  const source = 'assets/mission/themes/mountain.png';
  const file = path.resolve(source);
  const asset = await getAssetData(file, source, [], 'android', '/assets');
  const size = getAssetSize('png', readFileSync(file), file);

  assert.ok(asset.width > 0 && asset.height > 0);
  assert.deepEqual(size, {
    width: asset.width,
    height: asset.height,
  });
});
