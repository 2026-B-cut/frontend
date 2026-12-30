const assert = require('node:assert/strict');
const { test } = require('node:test');
const { ESLint } = require('eslint');
const { Brand } = require('../constants/design/colors.ts');

const eslint = new ESLint();

// 실제 프로젝트 ESLint 설정에 메모리상의 화면 코드를 전달합니다.
async function checkScreen(code, filePath = 'features/sample/SampleScreen.tsx') {
  const [result] = await eslint.lintText(code, { filePath });
  assert.equal(result.fatalErrorCount, 0, result.messages[0]?.message);
  return result.messages
    .filter(({ ruleId }) => ruleId?.startsWith('bcut/'))
    .map(({ messageId }) => messageId);
}

test('고정 스타일과 브랜드 색상 직접 입력을 찾는다', async () => {
  const code = [
    'const styles = StyleSheet.create({',
    '  card: {',
    '    paddingHorizontal: 24,',
    '    marginTop: -8,',
    '    gap: compact ? 4 : Spacing.sm,',
    '    borderTopLeftRadius: 12,',
    '    minHeight: 48,',
    '    fontWeight: "600",',
    '    aspectRatio: 1.5,',
    '    backgroundColor: "' + Brand[100].toLowerCase() + '",',
    '  },',
    '});',
    'const icon = <Feather size={24} />;',
  ].join('\n');
  assert.deepEqual(await checkScreen(code), [...Array(7).fill('token'), 'brand', 'token']);
});

test('공통 토큰, 안전 영역, 비율 계산, 그림자와 무채색을 허용한다', async () => {
  const code = [
    'const card = {',
    '  width: "100%", minWidth: 0, height: width * 0.5,',
    '  marginHorizontal: -Spacing.screenHorizontal,',
    '  paddingTop: topSafeInset + Spacing.md,',
    '  backgroundColor: Brand[100], color: "#111111",',
    '  borderRadius: size / 2, shadowOffset: { width: 0, height: 3 },',
    '};',
    'const icon = <Feather size={IconSize.lg} />;',
  ].join('\n');
  assert.deepEqual(await checkScreen(code), []);
});

test('기본 텍스트의 별칭과 화면의 직접 이미지 및 네트워크 호출을 찾는다', async () => {
  const code = [
    'import { Text as Label, TextInput } from "react-native";',
    'import logo from "../../assets/logo.png";',
    'const src = require("@/assets/image.svg");',
    'const form = <Label><TextInput /></Label>;',
    'fetch(url); new WebSocket(socketUrl);',
  ].join('\n');
  assert.deepEqual(await checkScreen(code), ['asset', 'asset', 'text', 'text', 'request', 'request']);
});

test('입력창 타입 참조와 공통 컴포넌트 내부의 기본 텍스트를 허용한다', async () => {
  const ref = 'import type { TextInput } from "react-native"; type InputRef = TextInput;';
  const base = 'import { Text } from "react-native"; const message = <Text />;';
  assert.deepEqual(await checkScreen(ref), []);
  assert.deepEqual(await checkScreen(base, 'components/ui/app-text.tsx'), []);
});
