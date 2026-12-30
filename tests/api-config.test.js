const assert = require('node:assert/strict');
const { test } = require('node:test');
const { API_BASE_URL, WS_BASE_URL, resolveApiAssetUrl } = require('../lib/api-config.ts');

test('소켓 주소는 앱의 API 서버와 프로토콜을 따른다', () => {
  const url = new URL(API_BASE_URL);
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  assert.equal(WS_BASE_URL, url.href.replace(/\/$/, ''));
});

test('이미지의 상대 경로와 과거 서버 주소를 현재 API 주소로 연결한다', () => {
  const path = '/images/mission.png?size=2';
  for (const prefix of ['', 'https://jjigeukka.kro.kr', '//jjigeukka.kro.kr']) {
    assert.equal(resolveApiAssetUrl(prefix + path), API_BASE_URL + path);
  }
  assert.equal(resolveApiAssetUrl(path.slice(1)), API_BASE_URL + path);
});

test('외부 이미지와 실기기 파일 주소는 유지하고 빈 입력을 처리한다', () => {
  for (const uri of ['https://cdn.example.com/photo.png', 'file:///photo.jpg', 'content://media/42']) {
    assert.equal(resolveApiAssetUrl(uri), uri);
  }
  assert.equal(resolveApiAssetUrl('  '), null);
  assert.equal(resolveApiAssetUrl(undefined), null);
});
