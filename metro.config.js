const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Windows에서 Metro가 앱과 네이티브 모듈의 Gradle 빌드 결과물까지 감시하면 시작이 지연됩니다.
config.resolver.blockList = [
  ...config.resolver.blockList,
  /[/\\]android[/\\](?:app[/\\])?(?:build|\.gradle|\.cxx)(?:[/\\]|$)/,
];

module.exports = config;
