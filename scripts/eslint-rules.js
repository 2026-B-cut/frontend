const { Brand } = require('../constants/design/colors.ts');

const shades = new Map(Object.entries(Brand).map(([shade, hex]) => [hex.toLowerCase(), shade]));
const typography = new Set(['fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'letterSpacing']);
const dimensions = new Set(['width', 'height', 'minWidth', 'maxWidth', 'minHeight', 'maxHeight']);
const spacing = /^(?:(?:margin|padding)(?:Horizontal|Vertical|Top|Bottom|Left|Right|Start|End)?|gap|columnGap|rowGap)$/;
const radius = /^border(?:Top|Bottom|Start|End)?(?:Left|Right|Start|End)?Radius$/;

// 조건식은 양쪽 값을 검사하고 화면 크기 등으로 계산한 값은 유지합니다.
function checkStyle(context, key, node, jsx = false) {
  if (!node) return;
  if (node.type === 'ConditionalExpression') {
    checkStyle(context, key, node.consequent, jsx);
    checkStyle(context, key, node.alternate, jsx);
    return;
  }
  if (node.type === 'TSAsExpression' || node.type === 'JSXExpressionContainer') {
    checkStyle(context, key, node.expression, jsx);
    return;
  }
  if (node.type === 'UnaryExpression' && node.operator === '-') {
    checkStyle(context, key, node.argument, jsx);
    return;
  }
  if (node.type !== 'Literal') return;

  const value = node.value;
  const number = typeof value === 'number';
  let token;
  if (typography.has(key) && (number || typeof value === 'string')) {
    token = 'Typography, FontWeight, LineHeight, LetterSpacing';
  } else if (number && spacing.test(key)) {
    token = 'Spacing';
  } else if (number && radius.test(key)) {
    token = 'Radius';
  } else if (number && dimensions.has(key) && value !== 0) {
    token = 'Size';
  } else if (number && key === 'aspectRatio') {
    token = 'AspectRatio';
  } else if (number && jsx && key === 'size') {
    token = 'IconSize 또는 Size';
  }

  if (token) {
    context.report({ node, messageId: 'token', data: { key, token } });
  }
}

const designTokens = {
  meta: {
    schema: [],
    messages: {
      token: '{{key}} 고정값은 @/constants/design의 {{token}}을 사용하세요.',
      brand: '브랜드 색상은 Brand[{{shade}}]를 사용하세요.',
    },
  },
  create(context) {
    return {
      Literal(node) {
        if (typeof node.value !== 'string') return;
        const shade = shades.get(node.value.toLowerCase());
        if (shade) context.report({ node, messageId: 'brand', data: { shade } });
      },
      Property(node) {
        if (node.parent.type !== 'ObjectExpression') return;
        const key = node.key.name ?? node.key.value;
        const parentKey = node.parent.parent.key;
        if (['shadowOffset', 'textShadowOffset'].includes(parentKey?.name ?? parentKey?.value)) return;
        checkStyle(context, key, node.value);
      },
      JSXAttribute(node) {
        checkStyle(context, node.name.name, node.value, true);
      },
    };
  },
};

const uiBoundaries = {
  meta: {
    schema: [],
    messages: {
      text: '화면 텍스트는 {{component}}를 사용하세요.',
      asset: '로컬 이미지는 constants/design에 등록하고 Icons 또는 Images로 불러오세요.',
      request: '네트워크 요청은 lib/의 API 모듈에서 처리하세요.',
      host: '서버 주소는 lib/api-config.ts에서 관리하세요.',
    },
  },
  create(context) {
    const nativeText = new Map();
    const file = context.filename.replaceAll('\\', '/');
    const textBase = /\/components\/(?:localized-text|ui\/app-text(?:-input)?)\.tsx$/.test(file);

    function checkAsset(node) {
      if (node && /(?:^|\/)assets\//.test(node.value)) {
        context.report({ node, messageId: 'asset' });
      }
    }

    return {
      ImportDeclaration(node) {
        checkAsset(node.source);
        if (textBase || node.source.value !== 'react-native') return;
        for (const spec of node.specifiers) {
          const name = spec.imported?.name;
          if (name === 'Text' || name === 'TextInput') {
            nativeText.set(spec.local.name, 'App' + name);
          }
        }
      },
      JSXOpeningElement(node) {
        const component = nativeText.get(node.name.name);
        if (component) context.report({ node: node.name, messageId: 'text', data: { component } });
      },
      CallExpression(node) {
        if (node.callee.name === 'require') checkAsset(node.arguments[0]);
        if (node.callee.name === 'fetch') context.report({ node, messageId: 'request' });
      },
      NewExpression(node) {
        if (node.callee.name === 'WebSocket') context.report({ node, messageId: 'request' });
      },
      'Literal, TemplateElement'(node) {
        const value = node.type === 'Literal' ? node.value : node.value.cooked;
        if (typeof value === 'string' && /^(?:https?|wss?):\/\/(?:api\.zzigkka\.app|jjigeukka\.kro\.kr)(?:[/:?#]|$)/i.test(value)) {
          context.report({ node, messageId: 'host' });
        }
      },
    };
  },
};

module.exports = {
  rules: {
    'design-tokens': designTokens,
    'ui-boundaries': uiBoundaries,
  },
};
