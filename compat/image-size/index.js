const { readFileSync } = require('node:fs');
const { imageSize } = require('image-size-v2');

// Metro 0.83.3은 경로와 버퍼를 모두 전달하고 image-size 2는 버퍼만 받습니다.
module.exports = function getImageSize(input) {
  return imageSize(typeof input === 'string' ? readFileSync(input) : input);
};
