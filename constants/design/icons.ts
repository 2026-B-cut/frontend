export const Icons = {
  // 로그인
  auth: {
    kakaoTalk: require('@/assets/auth/kakao_talk.png'),
  },

  // 미션
  mission: {
    mountain: require('@/assets/mission/themes/mountain.png'),
    sea: require('@/assets/mission/themes/sea.png'),
    city: require('@/assets/mission/themes/city.png'),
  },

  // 하단 메뉴
  navigation: {
    home: require('@/assets/navigation/home.svg'),
    homeFilled: require('@/assets/navigation/home_filled.svg'),
    map: require('@/assets/navigation/map.svg'),
    mapFilled: require('@/assets/navigation/map_filled.svg'),
    search: require('@/assets/navigation/search.svg'),
    calendar: require('@/assets/navigation/calendar.svg'),
    calendarFilled: require('@/assets/navigation/calendar_filled.svg'),
    profile: require('@/assets/navigation/profile.svg'),
    profileFilled: require('@/assets/navigation/profile_filled.svg'),
  },

  // 지도
  map: {
    mountain: require('@/assets/map/themes/mountain.svg'),
    mountainFilled: require('@/assets/map/themes/mountain_filled.svg'),
    city: require('@/assets/map/themes/city.svg'),
    cityFilled: require('@/assets/map/themes/city_filled.svg'),
    sea: require('@/assets/map/themes/sea.svg'),
    seaFilled: require('@/assets/map/themes/sea_filled.svg'),
  },

  // 약관
  terms: {
    checked: require('@/assets/terms/checked.svg'),
    unchecked: require('@/assets/terms/unchecked.svg'),
  },

  // 카메라
  camera: {
    back: require('@/assets/camera/back.svg'),
    switchCamera: require('@/assets/camera/switch_camera.svg'),
    flashOff: require('@/assets/camera/flash_off.svg'),
    flashOn: require('@/assets/camera/flash_on.svg'),
    timer: require('@/assets/camera/timer.svg'),
  },

  // 여행
  trip: {
    add: require('@/assets/trip/active/add.png'),
    addPeople: require('@/assets/trip/active/add_people.svg'),
    settings: require('@/assets/trip/active/settings.svg'),
    crown: require('@/assets/trip/crown.svg'),
    gallery: require('@/assets/trip/hub/gallery.svg'),
    crownBlack: require('@/assets/trip/edit/crown_black.svg'),
    chevronBlack: require('@/assets/trip/edit/chevron_black.svg'),
    chevronGray: require('@/assets/trip/edit/chevron_gray.svg'),
    nextArrow: require('@/assets/trip/review/next_arrow.svg'),
  },
} as const;
