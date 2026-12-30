const kakaoPlugin = '@react-native-seoul/kakao-login';

module.exports = ({ config }) => {
  const kakaoAppKey = process.env.EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY?.trim();

  if (!kakaoAppKey) {
    console.warn('EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY가 없어 카카오 로그인과 공유 링크 설정을 생략합니다.');
    return {
      ...config,
      plugins: config.plugins.filter((plugin) => plugin !== kakaoPlugin),
    };
  }

  // 로그인과 공유 링크에 같은 앱 키를 사용합니다.
  return {
    ...config,
    plugins: config.plugins.map((plugin) =>
      plugin === kakaoPlugin ? [plugin, { kakaoAppKey }] : plugin
    ),
    android: {
      ...config.android,
      intentFilters: [
        {
          action: 'VIEW',
          category: ['BROWSABLE', 'DEFAULT'],
          data: [
            {
              scheme: `kakao${kakaoAppKey}`,
              host: 'kakaolink',
            },
          ],
        },
        ...config.android.intentFilters,
      ],
    },
  };
};
