export const CATEGORIES = {
  ALL: { id: 'all', label: '전체 보기', icon: '🌟' },
  QUIRKY: { id: 'quirky', label: '🤪 별난 & 이색 기념일', icon: '🎪', color: 'from-amber-400 to-pink-500' },
  FOOD_FUN: { id: 'food_fun', label: '🍕 푸드 & 디저트 데이', icon: '🍩', color: 'from-orange-500 to-amber-400' },
  PET_NATURE: { id: 'pet_nature', label: '🐾 동물 & 반려 데이', icon: '🐱', color: 'from-emerald-500 to-teal-400' },
  POP_CULTURE: { id: 'pop_culture', label: '🎬 팝컬처 & 밈 & 라이프', icon: '🎮', color: 'from-indigo-500 to-purple-600' },
  LOVE_FRIEND: { id: 'love_friend', label: '💖 사랑 & 힐링 & 관계', icon: '🥰', color: 'from-rose-500 to-pink-400' }
};

export const CONTINENTS = {
  ALL: { id: 'all', label: '모든 대륙', icon: '🗺️' },
  GLOBAL: { id: 'global', label: '지구촌 공통', icon: '🌍' },
  ASIA: { id: 'asia', label: '아시아', icon: '🌏' },
  EUROPE: { id: 'europe', label: '유럽', icon: '🏰' },
  AMERICAS: { id: 'americas', label: '아메리카', icon: '🗽' },
  OCEANIA: { id: 'oceania', label: '오세아니아', icon: '🦘' }
};

export const MOODS = {
  ALL: { id: 'all', label: '모든 무드', emoji: '✨' },
  EXCITED: { id: 'excited', label: '신나는 / 유쾌', emoji: '🥳', color: 'from-amber-400 to-orange-500' },
  ROMANTIC: { id: 'romantic', label: '로맨틱 / 달콤', emoji: '🥰', color: 'from-rose-400 to-pink-500' },
  HEALING: { id: 'healing', label: '힐링 / 포근함', emoji: '🌿', color: 'from-emerald-400 to-teal-500' },
  NOSTALGIC: { id: 'nostalgic', label: '감성 / 아련함', emoji: '🍂', color: 'from-amber-600 to-yellow-700' },
  PASSIONATE: { id: 'passionate', label: '열정 / 텐션업', emoji: '🔥', color: 'from-red-500 to-rose-600' },
  CHILL: { id: 'chill', label: '편안한 / 칠한', emoji: '☕', color: 'from-indigo-400 to-purple-600' }
};


export const HOLIDAYS_DATA = [
  {
    "id": "h-0101",
    "month": 1,
    "day": 1,
    "name": "사과 선물하기의 날",
    "englishName": "Apple Gifting Day",
    "flag": "🍎🎁",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새해 첫날 소중한 이에게 빨간 사과를 선물하며 건강과 행운을 비는 날입니다.",
    "story": "사과 선물하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Apple",
        "artist": "GFRIEND",
        "genre": "Pop / Curation",
        "youtubeId": "X_9V_TqM8qQ",
        "reason": "빨간 사과처럼 상큼한 새해 인사"
      }
    ]
  },
  {
    "id": "h-0102",
    "month": 1,
    "day": 2,
    "name": "SF의 날",
    "englishName": "Science Fiction Day",
    "flag": "🛸🌌",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아이작 아시모프의 생일을 기려 SF 소설과 우주 영화를 탐험하는 날입니다.",
    "story": "SF의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Space Oddity",
        "artist": "David Bowie",
        "genre": "Pop / Curation",
        "youtubeId": "iYYRH4apXDo",
        "reason": "우주를 향한 신비로운 상상력"
      }
    ]
  },
  {
    "id": "h-0103",
    "month": 1,
    "day": 3,
    "name": "여성 락의 날",
    "englishName": "Women Rock! Day",
    "flag": "🎸⚡",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "파워풀한 보컬과 기타로 무대를 뒤흔드는 여성 로커들의 날입니다.",
    "story": "여성 락의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bad Reputation",
        "artist": "Joan Jett",
        "genre": "Pop / Curation",
        "youtubeId": "5RAXTw5x9OM",
        "reason": "당당하고 폭발적인 록 스피릿"
      }
    ]
  },
  {
    "id": "h-0104",
    "month": 1,
    "day": 4,
    "name": "세계 최면의 날",
    "englishName": "World Hypnotism Day",
    "flag": "🌀👀",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "레드썬! 잠재의식과 깊은 이완을 경험하며 마음을 다스리는 날입니다.",
    "story": "세계 최면의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hypnotize",
        "artist": "The Notorious B.I.G.",
        "genre": "Pop / Curation",
        "youtubeId": "glEI_AKXh3A",
        "reason": "중독성 넘치는 힙합 그루브"
      }
    ]
  },
  {
    "id": "h-0105",
    "month": 1,
    "day": 5,
    "name": "새의 날",
    "englishName": "National Bird Day",
    "flag": "🐦🌲",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "하늘을 자유롭게 나는 야생 조류들의 서식지를 지키는 날입니다.",
    "story": "새의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blackbird",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "Man4Xw8Xypo",
        "reason": "새들의 맑고 서정적인 지저귐"
      }
    ]
  },
  {
    "id": "h-0106",
    "month": 1,
    "day": 6,
    "name": "사과나무의 날",
    "englishName": "Apple Tree Day",
    "flag": "🌳🍎",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "달콤한 열매와 시원한 그늘을 내어주는 오랜 사과나무를 기리는 날입니다.",
    "story": "사과나무의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lemon Tree",
        "artist": "Fool's Garden",
        "genre": "Pop / Curation",
        "youtubeId": "wCQfkEkePx8",
        "reason": "나무 그늘 아래서의 여유"
      }
    ]
  },
  {
    "id": "h-0107",
    "month": 1,
    "day": 7,
    "name": "튀김의 날",
    "englishName": "Tempura Day",
    "flag": "🍤🍟",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "바삭바삭 소리까지 맛있는 새우튀김, 감자튀김을 바삭하게 튀겨 먹는 날입니다.",
    "story": "튀김의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Crispy",
        "artist": "Acoustic Pop",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "바삭바삭 튀김 소리처럼 경쾌한 비트"
      }
    ]
  },
  {
    "id": "h-0108",
    "month": 1,
    "day": 8,
    "name": "거품목욕의 날",
    "englishName": "Bubble Bath Day",
    "flag": "🛁🫧",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "향기로운 거품을 가득 채운 욕조에 몸을 담그고 피로를 푸는 날입니다.",
    "story": "거품목욕의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Splish Splash",
        "artist": "Bobby Darin",
        "genre": "Pop / Curation",
        "youtubeId": "4KmKkIxFgU4",
        "reason": "욕조 안에서 퐁당퐁당 파티"
      }
    ]
  },
  {
    "id": "h-0109",
    "month": 1,
    "day": 9,
    "name": "살구의 날",
    "englishName": "National Apricot Day",
    "flag": "🍑✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새콤달콤 주황빛 살구잼과 말린 살구를 간식으로 맛보는 날입니다.",
    "story": "살구의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Apricot",
        "artist": "Indie Pop",
        "genre": "Pop / Curation",
        "youtubeId": "2FflxUf_r7g",
        "reason": "살구처럼 부드럽고 달콤한 선율"
      }
    ]
  },
  {
    "id": "h-0110",
    "month": 1,
    "day": 10,
    "name": "독수리 보호의 날",
    "englishName": "Save the Eagles Day",
    "flag": "🦅🏔️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "높은 창공을 위엄 있게 활공하는 맹금류 독수리를 보호하는 날입니다.",
    "story": "독수리 보호의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fly Like an Eagle",
        "artist": "Steve Miller Band",
        "genre": "Pop / Curation",
        "youtubeId": "c1f7eZ8CE4c",
        "reason": "하늘 높이 날아오르는 독수리의 날개"
      }
    ]
  },
  {
    "id": "h-0111",
    "month": 1,
    "day": 11,
    "name": "물 웅덩이 밟기의 날",
    "englishName": "Step in a Puddle Day",
    "flag": "🥾💦",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "장화를 신고 길가 물웅덩이를 찰방찰방 밟으며 동심으로 뛰노는 날입니다.",
    "story": "물 웅덩이 밟기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Singin' in the Rain",
        "artist": "Gene Kelly",
        "genre": "Pop / Curation",
        "youtubeId": "D1ZYhVpdXbQ",
        "reason": "빗물 웅덩이를 첨벙이며 추는 댄스"
      }
    ]
  },
  {
    "id": "h-0112",
    "month": 1,
    "day": 12,
    "name": "열심히 일하기의 날",
    "englishName": "Work Hard Day",
    "flag": "💼🔥",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새해 목표를 향해 몰입하여 굵은 땀방울을 흘리는 성실함의 날입니다.",
    "story": "열심히 일하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Work",
        "artist": "Rihanna ft. Drake",
        "genre": "Pop / Curation",
        "youtubeId": "HL1UzIK-flA",
        "reason": "목표를 향해 달리는 뜨거운 에너지"
      }
    ]
  },
  {
    "id": "h-0113",
    "month": 1,
    "day": 13,
    "name": "오리의 날",
    "englishName": "Rubber Ducky Day",
    "flag": "🦆💛",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "욕조에 노란 고무 오리(러버덕)를 띄워놓고 목욕을 즐기는 날입니다.",
    "story": "오리의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rubber Duckie",
        "artist": "Sesame Street",
        "genre": "Pop / Curation",
        "youtubeId": "Mh85R-S23Wc",
        "reason": "세서미 스트리트의 노란 러버덕송"
      }
    ]
  },
  {
    "id": "h-0114",
    "month": 1,
    "day": 14,
    "name": "반려동물 차려 입히기의 날",
    "englishName": "Dress Up Your Pet Day",
    "flag": "🐶👗",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "강아지와 고양이에게 귀여운 옷과 스카프를 입혀 패셔니스타로 만드는 날입니다.",
    "story": "반려동물 차려 입히기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fancy",
        "artist": "TWICE (트와이스)",
        "genre": "Pop / Curation",
        "youtubeId": "kOHB85vDuow",
        "reason": "깜찍하고 화려한 패션쇼"
      }
    ]
  },
  {
    "id": "h-0115",
    "month": 1,
    "day": 15,
    "name": "베이글의 날",
    "englishName": "National Bagel Day",
    "flag": "🥯🧀",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "쫀득한 베이글을 반으로 갈라 크림치즈를 두툼하게 발라 먹는 날입니다.",
    "story": "베이글의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sunday Morning",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "S2Cti12XBw4",
        "reason": "베이글과 커피가 있는 일요일 아침"
      }
    ]
  },
  {
    "id": "h-0116",
    "month": 1,
    "day": 16,
    "name": "아무것도 아닌 날",
    "englishName": "Nothing Day",
    "flag": "🦥☕",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "축하할 일도 걱정할 일도 없이 오롯이 나만의 무념무상을 즐기는 날입니다.",
    "story": "아무것도 아닌 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Lazy Song",
        "artist": "Bruno Mars",
        "genre": "Pop / Curation",
        "youtubeId": "fLexgOxsZu0",
        "reason": "아무것도 안 해도 완벽한 하루"
      }
    ]
  },
  {
    "id": "h-0117",
    "month": 1,
    "day": 17,
    "name": "새해결심 다지기의 날",
    "englishName": "Ditch New Year's Resolutions Day",
    "flag": "🎯💪",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "작심삼일로 흐려진 새해 다짐을 다시 점검하고 힘차게 다지는 날입니다.",
    "story": "새해결심 다지기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "시작 (Start Over)",
        "artist": "가호 (Gaho)",
        "genre": "Pop / Curation",
        "youtubeId": "O0StKlRHVeE",
        "reason": "다시 일어서는 청춘의 다짐"
      }
    ]
  },
  {
    "id": "h-0118",
    "month": 1,
    "day": 18,
    "name": "고메커피의 날",
    "englishName": "Gourmet Coffee Day",
    "flag": "☕✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80",
    "description": "스페셜티 원두의 섬세한 산미와 풍미를 핸드드립으로 즐기는 날입니다.",
    "story": "고메커피의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "One More Cup of Coffee",
        "artist": "Bob Dylan",
        "genre": "Pop / Curation",
        "youtubeId": "D5Khy_03cZc",
        "reason": "깊고 아련한 방랑자의 커피"
      }
    ]
  },
  {
    "id": "h-0119",
    "month": 1,
    "day": 19,
    "name": "깡통의 날",
    "englishName": "Tin Can Day",
    "flag": "🥫🥫",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "음식을 오래 신선하게 보관해 주는 통조림 캔의 발명을 기리는 날입니다.",
    "story": "깡통의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Campbell's Soup Pop",
        "artist": "Andy Warhol",
        "genre": "Pop / Curation",
        "youtubeId": "4m1xGj5tUGE",
        "reason": "앤디 워홀 팝아트 속 통조림"
      }
    ]
  },
  {
    "id": "h-0120",
    "month": 1,
    "day": 20,
    "name": "치즈 애호가의 날",
    "englishName": "Cheese Lovers Day",
    "flag": "🧀🐭",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "고다, 브리, 체다, 파르미지아노 치즈를 듬뿍 올려 치즈 파티를 여는 날입니다.",
    "story": "치즈 애호가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Say Cheese",
        "artist": "Paul Russell",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "치즈처럼 쫀득하고 고소한 그루브"
      }
    ]
  },
  {
    "id": "h-0121",
    "month": 1,
    "day": 21,
    "name": "다람쥐 감사의 날",
    "englishName": "Squirrel Appreciation Day",
    "flag": "🐿️🌰",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "볼 가득 도토리를 물고 나무를 오르내리는 숲속 다람쥐를 아끼는 날입니다.",
    "story": "다람쥐 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rockin' Robin",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "lzQ8GDBA8Is",
        "reason": "나무 위를 깡총거리는 다람쥐"
      }
    ]
  },
  {
    "id": "h-0122",
    "month": 1,
    "day": 22,
    "name": "고양이에게 대답하기의 날",
    "englishName": "Answer Your Cat's Question Day",
    "flag": "🐱💬",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "냥이가 \"야옹~\" 하고 부르면 다정하게 \"왜 그래 우리 냥이?\" 대답해 주는 날입니다.",
    "story": "고양이에게 대답하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "고양이",
        "artist": "선우정아 ft. IU",
        "genre": "Pop / Curation",
        "youtubeId": "w-yS9g-yT2k",
        "reason": "고양이와 눈을 맞추고 나누는 대화"
      }
    ]
  },
  {
    "id": "h-0123",
    "month": 1,
    "day": 23,
    "name": "파이의 날",
    "englishName": "National Pie Day",
    "flag": "🥧🍎",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "바삭한 파이 크러스트 속에 사과와 호두를 채워 갓 구운 파이를 먹는 날입니다.",
    "story": "파이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "American Pie",
        "artist": "Don McLean",
        "genre": "Pop / Curation",
        "youtubeId": "iX_KEODucoE",
        "reason": "따끈한 애플파이의 추억"
      }
    ]
  },
  {
    "id": "h-0124",
    "month": 1,
    "day": 24,
    "name": "매킨토시 컴퓨터의 날",
    "englishName": "Macintosh Computer Day",
    "flag": "💻🍎",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1984년 스티브 잡스가 최초의 매킨토시를 세상에 선보인 혁신의 날입니다.",
    "story": "매킨토시 컴퓨터의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Computer Love",
        "artist": "Kraftwerk",
        "genre": "Pop / Curation",
        "youtubeId": "ZtWTUt2RZh0",
        "reason": "1984 매킨토시가 연 미래"
      }
    ]
  },
  {
    "id": "h-0125",
    "month": 1,
    "day": 25,
    "name": "거꾸로의 날",
    "englishName": "Opposite Day",
    "flag": "🙃🔄",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "옷을 거꾸로 입거나 거꾸로 말하며 엉뚱하고 유쾌하게 장난치는 날입니다.",
    "story": "거꾸로의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Upside Down",
        "artist": "Jack Johnson",
        "genre": "Pop / Curation",
        "youtubeId": "dqH173q560U",
        "reason": "세상을 거꾸로 보면 더 재미있어요"
      }
    ]
  },
  {
    "id": "h-0126",
    "month": 1,
    "day": 26,
    "name": "그린주스의 날",
    "englishName": "Green Juice Day",
    "flag": "🥬🍏",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "케일, 사과, 샐러리를 착즙한 파릇파릇 그린 주스로 디톡스하는 날입니다.",
    "story": "그린주스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Green Green Grass",
        "artist": "George Ezra",
        "genre": "Pop / Curation",
        "youtubeId": "gOkyb7gT_Y4",
        "reason": "몸속까지 맑아지는 초록빛 활력"
      }
    ]
  },
  {
    "id": "h-0127",
    "month": 1,
    "day": 27,
    "name": "시계에 펀치 날리는 날",
    "englishName": "Punch the Clock Day",
    "flag": "⏰👊",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "칼퇴근의 순간! 출퇴근 기록기에 시원하게 펀치를 날리고 퇴근하는 날입니다.",
    "story": "시계에 펀치 날리는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "9 to 5",
        "artist": "Dolly Parton",
        "genre": "Pop / Curation",
        "youtubeId": "UbxUSsFXYo4",
        "reason": "칼퇴근을 부르는 경쾌한 노동요"
      }
    ]
  },
  {
    "id": "h-0128",
    "month": 1,
    "day": 28,
    "name": "데이지의 날",
    "englishName": "Daisy Day",
    "flag": "🌼🤍",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "순수함과 평화를 상징하는 하얀 데이지 꽃잎을 띄워 차를 마시는 날입니다.",
    "story": "데이지의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Daisies",
        "artist": "Katy Perry",
        "genre": "Pop / Curation",
        "youtubeId": "NutH4Q5d-v4",
        "reason": "들판에 피어난 순백의 데이지"
      }
    ]
  },
  {
    "id": "h-0129",
    "month": 1,
    "day": 29,
    "name": "퍼즐의 날",
    "englishName": "National Puzzle Day",
    "flag": "🧩🧠",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1,000피스 직소 퍼즐을 한 조각씩 맞춰가며 집중과 쾌감을 맛보는 날입니다.",
    "story": "퍼즐의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Puzzle Pieces",
        "artist": "Saint Motel",
        "genre": "Pop / Curation",
        "youtubeId": "2eGWW8M_n6Y",
        "reason": "마지막 한 조각이 딱 맞아떨어질 때"
      }
    ]
  },
  {
    "id": "h-0130",
    "month": 1,
    "day": 30,
    "name": "공룡 그리기의 날",
    "englishName": "Draw a Dinosaur Day",
    "flag": "🎨🦖",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "크레파스를 쥐고 상상 속 알록달록한 공룡을 신나게 스케치하는 날입니다.",
    "story": "공룡 그리기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Walk the Dinosaur",
        "artist": "Was (Not Was)",
        "genre": "Pop / Curation",
        "youtubeId": "vgiDcPhgk_8",
        "reason": "공룡을 그리며 쿵쾅쿵쾅 댄스"
      }
    ]
  },
  {
    "id": "h-0131",
    "month": 1,
    "day": 31,
    "name": "국제 얼룩말의 날",
    "englishName": "International Zebra Day",
    "flag": "🦓🖤",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "흑백 줄무늬가 아름다운 아프리카 사바나의 얼룩말을 지키는 날입니다.",
    "story": "국제 얼룩말의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Zebra",
        "artist": "Beach House",
        "genre": "Pop / Curation",
        "youtubeId": "N-wfbRWvWdQ",
        "reason": "흑백 줄무늬처럼 몽환적인 드림팝"
      }
    ]
  },
  {
    "id": "h-0201",
    "month": 2,
    "day": 1,
    "name": "비밀번호 바꾸기의 날",
    "englishName": "Change Your Password Day",
    "flag": "🔐🛡️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "안전한 디지털 생활을 위해 오래된 패스워드를 든든하게 변경하는 날입니다.",
    "story": "비밀번호 바꾸기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Secret",
        "artist": "Madonna",
        "genre": "Pop / Curation",
        "youtubeId": "EPHWR4d3FJQ",
        "reason": "나만의 철통 보안 암호"
      }
    ]
  },
  {
    "id": "h-0202",
    "month": 2,
    "day": 2,
    "name": "고슴도치의 날",
    "englishName": "Hedgehog Day",
    "flag": "🦔🤎",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "가시 속에 숨겨진 젤리 발바닥과 둥근 몸을 지닌 귀여운 고슴도치의 날입니다.",
    "story": "고슴도치의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sonic the Hedgehog Theme",
        "artist": "SEGA",
        "genre": "Pop / Curation",
        "youtubeId": "NTa6Xbzfq1U",
        "reason": "바람돌이 소닉의 질주"
      }
    ]
  },
  {
    "id": "h-0203",
    "month": 2,
    "day": 3,
    "name": "골든 리트리버의 날",
    "englishName": "Golden Retriever Day",
    "flag": "🐕🦮",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "천사견 인절미! 황금빛 털과 인자한 미소를 지닌 골든 리트리버를 사랑하는 날입니다.",
    "story": "골든 리트리버의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Are My Sunshine",
        "artist": "Johnny Cash",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "황금빛 햇살을 닮은 골든 리트리버"
      }
    ]
  },
  {
    "id": "h-0204",
    "month": 2,
    "day": 4,
    "name": "스웨터의 날",
    "englishName": "National Sweater Day",
    "flag": "🧶🧣",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "포근하고 도톰한 털 스웨터를 입고 실내 온도를 지키며 에너지를 절약하는 날입니다.",
    "story": "스웨터의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sweater Weather",
        "artist": "The Neighbourhood",
        "genre": "Pop / Curation",
        "youtubeId": "GCdwKhTtNNw",
        "reason": "스웨터 속에 폭 안기고 싶은 날"
      }
    ]
  },
  {
    "id": "h-0205",
    "month": 2,
    "day": 5,
    "name": "초콜릿 퐁듀의 날",
    "englishName": "Chocolate Fondue Day",
    "flag": "🍫🍓",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "녹아내리는 따뜻한 초콜릿 분수에 딸기와 마시멜로를 콕 찍어 먹는 날입니다.",
    "story": "초콜릿 퐁듀의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Chocolate",
        "artist": "The 1975",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "퐁듀에 푹 빠지는 달콤함"
      }
    ]
  },
  {
    "id": "h-0206",
    "month": 2,
    "day": 6,
    "name": "젓가락의 날",
    "englishName": "Chopsticks Day",
    "flag": "🥢🍜",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "나무젓가락을 딱 쪼개어 라면과 초밥을 야무지게 집어 먹는 날입니다.",
    "story": "젓가락의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Chopsticks (젓가락 행진곡)",
        "artist": "Euphemia Allen",
        "genre": "Pop / Curation",
        "youtubeId": "G4nX0X4vmUU",
        "reason": "피아노로 치는 신나는 젓가락 행진곡"
      }
    ]
  },
  {
    "id": "h-0207",
    "month": 2,
    "day": 7,
    "name": "발레의 날",
    "englishName": "National Ballet Day",
    "flag": "🩰🦢",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "토슈즈를 신고 사뿐사뿐 백조의 호수를 연기하는 우아한 발레의 날입니다.",
    "story": "발레의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Swan Lake (백조의 호수)",
        "artist": "Tchaikovsky",
        "genre": "Pop / Curation",
        "youtubeId": "ENETOpNpMrg",
        "reason": "우아하고 장엄한 차이코프스키 발레"
      }
    ]
  },
  {
    "id": "h-0208",
    "month": 2,
    "day": 8,
    "name": "웃고 부자되기의 날",
    "englishName": "Laugh and Get Rich Day",
    "flag": "😆💰",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "웃으면 복이 오듯 호탕하게 웃으며 긍정의 부를 끌어당기는 날입니다.",
    "story": "웃고 부자되기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy",
        "artist": "Pharrell Williams",
        "genre": "Pop / Curation",
        "youtubeId": "ZbZSe6N_BXs",
        "reason": "웃음꽃이 피어나는 부자 데이"
      }
    ]
  },
  {
    "id": "h-0209",
    "month": 2,
    "day": 9,
    "name": "치통의 날",
    "englishName": "Toothache Day",
    "flag": "🦷🩹",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "이 쑤시는 날! 양치질의 소중함을 되새기고 치과 검진을 예약하는 날입니다.",
    "story": "치통의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Can't Feel My Face",
        "artist": "The Weeknd",
        "genre": "Pop / Curation",
        "youtubeId": "KEI4qS44ViI",
        "reason": "치과 치료 후의 얼얼한 안도감"
      }
    ]
  },
  {
    "id": "h-0210",
    "month": 2,
    "day": 10,
    "name": "우산의 날",
    "englishName": "Umbrella Day",
    "flag": "☔🌂",
    "isQuirky": true,
    "category": "quirky",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "알록달록 예쁜 우산을 펼쳐 들고 떨어지는 빗방울 소리를 듣는 날입니다.",
    "story": "우산의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Umbrella",
        "artist": "Rihanna ft. JAY-Z",
        "genre": "Pop / Curation",
        "youtubeId": "CvBfHwUxHIk",
        "reason": "비 오는 날 내 우산이 되어줄게"
      }
    ]
  },
  {
    "id": "h-0211",
    "month": 2,
    "day": 11,
    "name": "기타 꺼내기의 날",
    "englishName": "Get Out Your Guitar Day",
    "flag": "🎸🎶",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "방구석에 잠들어 있던 통기타를 꺼내 튜닝하고 코드를 짚어보는 날입니다.",
    "story": "기타 꺼내기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Guitar Man",
        "artist": "Bread",
        "genre": "Pop / Curation",
        "youtubeId": "yYvkICbTZIQ",
        "reason": "기타 줄을 튕기며 부르는 노래"
      }
    ]
  },
  {
    "id": "h-0212",
    "month": 2,
    "day": 12,
    "name": "잃어버린 동전의 날",
    "englishName": "Lost Penny Day",
    "flag": "🪙🛋️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "소파 틈새와 코트 주머니에서 굴러다니던 행운의 동전을 찾아내는 날입니다.",
    "story": "잃어버린 동전의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Penny Lane",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "S-rB0pHI9fU",
        "reason": "골목길 속 페니 레인의 추억"
      }
    ]
  },
  {
    "id": "h-0213",
    "month": 2,
    "day": 13,
    "name": "세계 라디오의 날",
    "englishName": "World Radio Day",
    "flag": "📻🎙️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "주파수 다이얼을 맞추며 DJ의 목소리와 사연에 귀 기울이던 라디오의 날입니다.",
    "story": "세계 라디오의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Radio Ga Ga",
        "artist": "Queen",
        "genre": "Pop / Curation",
        "youtubeId": "azdwsXLmrHE",
        "reason": "밤하늘을 흐르는 라디오 전파"
      }
    ]
  },
  {
    "id": "h-0214",
    "month": 2,
    "day": 14,
    "name": "도서관 애호가의 날",
    "englishName": "Library Lovers Day",
    "flag": "📚🏛️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "조용한 도서관 서가 사이를 거닐며 오래된 종이책 냄새를 맡는 날입니다.",
    "story": "도서관 애호가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Book of Love",
        "artist": "Peter Gabriel",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "도서관에서 발견한 사랑의 문장"
      }
    ]
  },
  {
    "id": "h-0215",
    "month": 2,
    "day": 15,
    "name": "세계 하마의 날",
    "englishName": "World Hippo Day",
    "flag": "🦛💧",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "물속에서 커다란 입을 쩌억 벌리며 하품하는 귀여운 하마를 지키는 날입니다.",
    "story": "세계 하마의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I Want a Hippopotamus for Christmas",
        "artist": "Gayla Peevey",
        "genre": "Pop / Curation",
        "youtubeId": "2Dec9Jb_Ac4",
        "reason": "하마를 사랑하는 크리스마스 송"
      }
    ]
  },
  {
    "id": "h-0216",
    "month": 2,
    "day": 16,
    "name": "아몬드의 날",
    "englishName": "National Almond Day",
    "flag": "🥜✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "고소하게 볶은 아몬드와 달콤한 아몬드 브리즈를 마시는 건강의 날입니다.",
    "story": "아몬드의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Nutcracker Suite",
        "artist": "Tchaikovsky",
        "genre": "Pop / Curation",
        "youtubeId": "M8J8urC_8Ac",
        "reason": "오독오독 고소한 아몬드"
      }
    ]
  },
  {
    "id": "h-0217",
    "month": 2,
    "day": 17,
    "name": "공공 과학의 날",
    "englishName": "Public Science Day",
    "flag": "🔬🌌",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "과학관에서 우주 체험을 하고 일상 속 과학의 원리를 깨닫는 날입니다.",
    "story": "공공 과학의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Weird Science",
        "artist": "Oingo Boingo",
        "genre": "Pop / Curation",
        "youtubeId": "dvgZkm1xWPE",
        "reason": "신비롭고 유쾌한 과학의 세계"
      }
    ]
  },
  {
    "id": "h-0218",
    "month": 2,
    "day": 18,
    "name": "아침에 아이스크림 먹는 날",
    "englishName": "Eat Ice Cream for Breakfast Day",
    "flag": "🍦🥞",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "눈뜨자마자 시원하고 달콤한 아이스크림을 와플에 얹어 먹는 일탈의 날입니다.",
    "story": "아침에 아이스크림 먹는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ice Cream",
        "artist": "BLACKPINK",
        "genre": "Pop / Curation",
        "youtubeId": "vRXZj0DzXIA",
        "reason": "아침부터 터지는 달콤한 행복"
      }
    ]
  },
  {
    "id": "h-0219",
    "month": 2,
    "day": 19,
    "name": "아라비안 말의 날",
    "englishName": "Arabian Horse Day",
    "flag": "🐎🏜️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "우아한 목선과 날렵한 발걸음으로 사막을 질주하는 아라비아 명마의 날입니다.",
    "story": "아라비안 말의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wild Horses",
        "artist": "The Rolling Stones",
        "genre": "Pop / Curation",
        "youtubeId": "SQThb4fCMNE",
        "reason": "사막을 달리는 야생마의 자유"
      }
    ]
  },
  {
    "id": "h-0220",
    "month": 2,
    "day": 20,
    "name": "수갑의 날",
    "englishName": "Handcuff Day",
    "flag": "🔒👮",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1912년 현대식 수갑 특허를 기리며 탈출 마술의 트릭을 감상하는 날입니다.",
    "story": "수갑의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Locked Out of Heaven",
        "artist": "Bruno Mars",
        "genre": "Pop / Curation",
        "youtubeId": "e-fA-gBCkj0",
        "reason": "천국에 갇힌 듯한 펑키 사운드"
      }
    ]
  },
  {
    "id": "h-0221",
    "month": 2,
    "day": 21,
    "name": "카드 읽기의 날",
    "englishName": "Card Reading Day",
    "flag": "🃏🔮",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신비로운 타로 카드를 펼치고 미래의 운세와 마음을 읽어보는 날입니다.",
    "story": "카드 읽기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Tarot",
        "artist": "Bad Bunny",
        "genre": "Pop / Curation",
        "youtubeId": "bESGLojXLTc",
        "reason": "타로 카드가 들려주는 신비한 이야기"
      }
    ]
  },
  {
    "id": "h-0222",
    "month": 2,
    "day": 22,
    "name": "강아지 산책의 날",
    "englishName": "Walking the Dog Day",
    "flag": "🐕🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "리드줄을 잡고 댕댕이와 함께 공원 풀밭을 힘차게 달리는 날입니다.",
    "story": "강아지 산책의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Walking the Dog",
        "artist": "fun.",
        "genre": "Pop / Curation",
        "youtubeId": "3U7E7k7fO_M",
        "reason": "신나는 발걸음의 산책길"
      }
    ]
  },
  {
    "id": "h-0223",
    "month": 2,
    "day": 23,
    "name": "강아지 비스킷의 날",
    "englishName": "Dog Biscuit Day",
    "flag": "🦴🐶",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "바삭한 뼈다귀 모양 수제 비스킷을 반려견에게 선물하는 날입니다.",
    "story": "강아지 비스킷의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hound Dog",
        "artist": "Elvis Presley",
        "genre": "Pop / Curation",
        "youtubeId": "lzQ8GDBA8Is",
        "reason": "비스킷을 받아먹는 강아지의 꼬리"
      }
    ]
  },
  {
    "id": "h-0224",
    "month": 2,
    "day": 24,
    "name": "나는 고수가 싫어의 날",
    "englishName": "I Hate Coriander Day",
    "flag": "🌿🚫",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "비누 맛 나는 고수(실란트로)를 단호하게 빼달라고 외치는 반(反)고수파의 날입니다.",
    "story": "나는 고수가 싫어의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "No (I Hate It)",
        "artist": "Meghan Trainor",
        "genre": "Pop / Curation",
        "youtubeId": "g7rB1u6ZcZ4",
        "reason": "단호하게 \"고수 빼주세요!\""
      }
    ]
  },
  {
    "id": "h-0225",
    "month": 2,
    "day": 25,
    "name": "피스톨 특허의 날",
    "englishName": "Pistol Patent Day",
    "flag": "🤠🔫",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1836년 새뮤얼 콜트의 리볼버 특허와 서부 개척 영화의 총잡이를 기리는 날입니다.",
    "story": "피스톨 특허의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bang Bang",
        "artist": "Nancy Sinatra",
        "genre": "Pop / Curation",
        "youtubeId": "T5Xl0Qry-hA",
        "reason": "서부 영화의 서늘한 총성"
      }
    ]
  },
  {
    "id": "h-0226",
    "month": 2,
    "day": 26,
    "name": "동화 읽어주기의 날",
    "englishName": "Tell a Fairy Tale Day",
    "flag": "📖🧚",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아이들에게 신데렐라, 백설공주 옛날이야기를 들려주며 잠드는 날입니다.",
    "story": "동화 읽어주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "When You Wish Upon a Star",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "pguMUFyJ3DQ",
        "reason": "별에게 소원을 비는 동화의 밤"
      }
    ]
  },
  {
    "id": "h-0227",
    "month": 2,
    "day": 27,
    "name": "국제 북극곰의 날",
    "englishName": "International Polar Bear Day",
    "flag": "🐻‍❄️❄️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "빙하가 녹아가는 북극에서 살아가는 순백의 북극곰을 보호하는 날입니다.",
    "story": "국제 북극곰의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Coldplay - Fix You",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "k4V3Mo61fJM",
        "reason": "빙하 위의 북극곰을 지키는 노래"
      }
    ]
  },
  {
    "id": "h-0228",
    "month": 2,
    "day": 28,
    "name": "이빨요정의 날",
    "englishName": "Tooth Fairy Day",
    "flag": "🧚🪙",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "베개 밑에 빠진 이를 넣어두면 동전으로 바꿔주는 이빨 요정을 기다리는 날입니다.",
    "story": "이빨요정의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fairy Fountain Theme (Zelda)",
        "artist": "Koji Kondo",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "베개 밑 요정의 은빛 마법"
      }
    ]
  },
  {
    "id": "h-0229",
    "month": 2,
    "day": 29,
    "name": "국제시간 환불의 날",
    "englishName": "Leap Day / Rare Day",
    "flag": "⌛✨",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "4년에 단 한 번 찾아오는 2월 29일! 덤으로 얻은 하루를 특별하게 즐기는 날입니다.",
    "story": "국제시간 환불의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Time After Time",
        "artist": "Cyndi Lauper",
        "genre": "Pop / Curation",
        "youtubeId": "VdQY7XZwfFU",
        "reason": "시간을 뛰어넘는 영원한 순간"
      }
    ]
  },
  {
    "id": "h-0301",
    "month": 3,
    "day": 1,
    "name": "웰시코기의 날",
    "englishName": "Welsh Corgi Day",
    "flag": "🐶🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "짧은 다리와 치명적인 식빵 엉덩이를 흔들며 걷는 귀여운 웰시코기의 날입니다.",
    "story": "웰시코기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Corgi Song",
        "artist": "Acoustic",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "웰시코기처럼 발랄하고 귀여운 어쿠스틱"
      }
    ]
  },
  {
    "id": "h-0302",
    "month": 3,
    "day": 2,
    "name": "국제 고양이 구조의 날",
    "englishName": "International Cat Rescue Day",
    "flag": "🐱🏠",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "길 위의 아기 고양이와 유기묘들을 따뜻하게 구조하고 입양하는 날입니다.",
    "story": "국제 고양이 구조의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "고양이",
        "artist": "선우정아 ft. IU",
        "genre": "Pop / Curation",
        "youtubeId": "w-yS9g-yT2k",
        "reason": "고양이의 따뜻한 눈망울"
      }
    ]
  },
  {
    "id": "h-0303",
    "month": 3,
    "day": 3,
    "name": "세계 야생 동물의 날",
    "englishName": "World Wildlife Day",
    "flag": "🦁🌿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "대자연 속에서 살아가는 야생 동물들의 자유와 서식지를 지키는 날입니다.",
    "story": "세계 야생 동물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Circle of Life",
        "artist": "Elton John",
        "genre": "Pop / Curation",
        "youtubeId": "GibiNy4d4gc",
        "reason": "대자연의 웅장한 생명의 순환"
      }
    ]
  },
  {
    "id": "h-0304",
    "month": 3,
    "day": 4,
    "name": "왈츠 추기의 날",
    "englishName": "Dance the Waltz Day",
    "flag": "💃🕺",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "쿵짝짝 쿵짝짝 3박자 리듬에 맞춰 우아하게 왈츠를 추며 턴을 도는 날입니다.",
    "story": "왈츠 추기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Blue Danube (푸른 도나우강)",
        "artist": "Johann Strauss",
        "genre": "Pop / Curation",
        "youtubeId": "ENETOpNpMrg",
        "reason": "우아하고 경쾌한 왈츠의 명곡"
      }
    ]
  },
  {
    "id": "h-0305",
    "month": 3,
    "day": 5,
    "name": "릴 필름의 날",
    "englishName": "Reel Film Day",
    "flag": "🎞️🎬",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "필름 영사기 돌아가는 소리와 아날로그 35mm 릴 필름 영화의 질감을 감상하는 날입니다.",
    "story": "릴 필름의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cinema Paradiso (시네마 천국)",
        "artist": "Ennio Morricone",
        "genre": "Pop / Curation",
        "youtubeId": "1FzVWlOKEW8",
        "reason": "영사기 불빛과 눈물겨운 영화의 추억"
      }
    ]
  },
  {
    "id": "h-0306",
    "month": 3,
    "day": 6,
    "name": "오레오 쿠키의 날",
    "englishName": "National Oreo Day",
    "flag": "🍪🥛",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "비틀어 열고, 크림을 맛보고, 우유에 퐁당 찍어 먹는 국민 쿠키 오레오의 날입니다.",
    "story": "오레오 쿠키의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "09R8_2nJtjg",
        "reason": "오레오처럼 달콤한 팝"
      }
    ]
  },
  {
    "id": "h-0307",
    "month": 3,
    "day": 7,
    "name": "세계 식물의 힘의 날",
    "englishName": "Plant Power Day",
    "flag": "🌱🌿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "초록빛 반려식물과 채식의 건강한 에너지를 느끼는 그린 데이입니다.",
    "story": "세계 식물의 힘의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Green Green Grass",
        "artist": "George Ezra",
        "genre": "Pop / Curation",
        "youtubeId": "gOkyb7gT_Y4",
        "reason": "초록 풀밭의 싱그러움"
      }
    ]
  },
  {
    "id": "h-0308",
    "month": 3,
    "day": 8,
    "name": "레트로 비디오게임의 날",
    "englishName": "Retro Video Game Day",
    "flag": "🕹️👾",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "도트 그래픽과 8비트 사운드팩의 고전 아케이드 게임을 즐기는 레트로 데이입니다.",
    "story": "레트로 비디오게임의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Super Mario Bros Theme",
        "artist": "Koji Kondo",
        "genre": "Pop / Curation",
        "youtubeId": "NTa6Xbzfq1U",
        "reason": "8비트 도트 게임 감성"
      }
    ]
  },
  {
    "id": "h-0309",
    "month": 3,
    "day": 9,
    "name": "패닉의 날",
    "englishName": "Panic Day",
    "flag": "😱💦",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "마음속 불안과 패닉을 밖으로 훌훌 털어내고 시원하게 소리 지르는 날입니다.",
    "story": "패닉의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Don't Panic",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "y4w7IbgFfXw",
        "reason": "불안한 마음을 달래주는 콜드플레이의 노래"
      }
    ]
  },
  {
    "id": "h-0310",
    "month": 3,
    "day": 10,
    "name": "유선 전화기의 날",
    "englishName": "Landline Telephone Day",
    "flag": "☎️📞",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "딸깍딸깍 다이얼을 돌리고 수화기를 귀에 대던 유선 전화기의 추억을 나누는 날입니다.",
    "story": "유선 전화기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Payphone",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "KRaWnd3LJfs",
        "reason": "동전을 넣고 걸던 전화의 추억"
      }
    ]
  },
  {
    "id": "h-0311",
    "month": 3,
    "day": 11,
    "name": "키 사슴 인식의 날",
    "englishName": "Key Deer Awareness Day",
    "flag": "🦌🏝️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "플로리다 키 제도에 사는 손바닥만 한 미니 사슴 키 디어의 보존을 기리는 날입니다.",
    "story": "키 사슴 인식의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Deer in the Headlights",
        "artist": "Owl City",
        "genre": "Pop / Curation",
        "youtubeId": "jXm2rR8YkQI",
        "reason": "숲속 사슴의 맑은 눈망울"
      }
    ]
  },
  {
    "id": "h-0312",
    "month": 3,
    "day": 12,
    "name": "꽃 심기의 날",
    "englishName": "Plant a Flower Day",
    "flag": "🌸🌷",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "화분에 흙을 채우고 튤립과 프리지어 씨앗을 심어 봄을 맞이하는 날입니다.",
    "story": "꽃 심기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Flowers",
        "artist": "Miley Cyrus",
        "genre": "Pop / Curation",
        "youtubeId": "G7KNmW9a75Y",
        "reason": "나에게 꽃을 선물하고 심는 날"
      }
    ]
  },
  {
    "id": "h-0313",
    "month": 3,
    "day": 13,
    "name": "스마트&섹시의 날",
    "englishName": "Smart & Sexy Day",
    "flag": "👠🧠",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "지성과 당당한 매력을 겸비한 내 자신의 아름다움을 찬양하는 날입니다.",
    "story": "스마트&섹시의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Run the World (Girls)",
        "artist": "Beyonce",
        "genre": "Pop / Curation",
        "youtubeId": "VBmMU_iwe6U",
        "reason": "당당하고 스마트한 걸크러시"
      }
    ]
  },
  {
    "id": "h-0314",
    "month": 3,
    "day": 14,
    "name": "출근길에 드리블 하는 날",
    "englishName": "Dribble to Work Day",
    "flag": "🏀⛹️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "출근길 농구공을 통통 튀기며 드리블하듯 활기차게 걸어가는 유쾌한 날입니다.",
    "story": "출근길에 드리블 하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Space Jam Theme",
        "artist": "Quad City DJ's",
        "genre": "Pop / Curation",
        "youtubeId": "J9FImc2LOr8",
        "reason": "드리블 비트에 맞춘 댄스"
      }
    ]
  },
  {
    "id": "h-0315",
    "month": 3,
    "day": 15,
    "name": "땅콩 애호가의 날",
    "englishName": "Peanut Lovers Day",
    "flag": "🥜🐿️",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "고소한 땅콩버터를 듬뿍 발라 빵을 먹는 땅콩 마니아들의 축제입니다.",
    "story": "땅콩 애호가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Peanut Butter Jelly Time",
        "artist": "Buckwheat Boyz",
        "genre": "Pop / Curation",
        "youtubeId": "s8MDNFaGfT4",
        "reason": "중독성 넘치는 땅콩송"
      }
    ]
  },
  {
    "id": "h-0316",
    "month": 3,
    "day": 16,
    "name": "판다의 날",
    "englishName": "National Panda Day",
    "flag": "🐼🎋",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "대나무를 우적우적 씹어 먹으며 데굴데굴 구르는 귀여운 판다를 사랑하는 날입니다.",
    "story": "판다의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kung Fu Fighting",
        "artist": "CeeLo Green",
        "genre": "Pop / Curation",
        "youtubeId": "bmfudW7rbG0",
        "reason": "쿵푸팬더 포의 귀여운 쿵푸"
      }
    ]
  },
  {
    "id": "h-0317",
    "month": 3,
    "day": 17,
    "name": "캠프파이어 걸스의 날",
    "englishName": "Camp Fire Girls Day",
    "flag": "🔥🏕️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "모닥불 가에 모여 마시멜로를 구우며 우정을 노래하던 캠핑의 날입니다.",
    "story": "캠프파이어 걸스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Campfire Song",
        "artist": "SpongeBob",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "모닥불 앞에서 부르는 우정송"
      }
    ]
  },
  {
    "id": "h-0318",
    "month": 3,
    "day": 18,
    "name": "어색한 순간의 날",
    "englishName": "Awkward Moments Day",
    "flag": "😅👀",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "실수하거나 어색했던 순간들을 부끄러워하지 않고 웃음으로 넘기는 날입니다.",
    "story": "어색한 순간의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Awkward",
        "artist": "San Cisco",
        "genre": "Pop / Curation",
        "youtubeId": "YcQvp31n6i4",
        "reason": "어색함도 귀여워지는 인디 팝"
      }
    ]
  },
  {
    "id": "h-0319",
    "month": 3,
    "day": 19,
    "name": "초콜릿 캐러멜의 날",
    "englishName": "Chocolate Caramel Day",
    "flag": "🍫🍮",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "달콤한 초콜릿과 쫀득한 캐러멜이 입안에서 부드럽게 녹아내리는 날입니다.",
    "story": "초콜릿 캐러멜의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Caramel",
        "artist": "Suzanne Vega",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "달콤쌉싸름한 캐러멜 선율"
      }
    ]
  },
  {
    "id": "h-0320",
    "month": 3,
    "day": 20,
    "name": "국제 행복의 날",
    "englishName": "International Day of Happiness",
    "flag": "😄🎉",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "서로에게 밝은 미소와 긍정의 기운을 전하는 UN 공식 행복의 날입니다.",
    "story": "국제 행복의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy",
        "artist": "Pharrell Williams",
        "genre": "Pop / Curation",
        "youtubeId": "ZbZSe6N_BXs",
        "reason": "행복의 날 공식 테마송"
      }
    ]
  },
  {
    "id": "h-0321",
    "month": 3,
    "day": 21,
    "name": "빅뱅의 날",
    "englishName": "Big Bang Day",
    "flag": "🌌💥",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "138억 년 전 우주의 대폭발 탄생을 기념하며 밤하늘 은하수를 감상하는 날입니다.",
    "story": "빅뱅의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Big Bang Theory Theme",
        "artist": "Barenaked Ladies",
        "genre": "Pop / Curation",
        "youtubeId": "K1R8Y0x8L-I",
        "reason": "우주 탄생의 비밀을 노래한 곡"
      }
    ]
  },
  {
    "id": "h-0322",
    "month": 3,
    "day": 22,
    "name": "물범의 날",
    "englishName": "World Seal Day",
    "flag": "🦭🌊",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "둥글둥글 귀여운 바다표범과 물범들의 해양 생태계를 지키는 날입니다.",
    "story": "물범의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kiss from a Rose",
        "artist": "Seal",
        "genre": "Pop / Curation",
        "youtubeId": "AMD2TwRvuoU",
        "reason": "물범처럼 우아한 보컬의 명곡"
      }
    ]
  },
  {
    "id": "h-0323",
    "month": 3,
    "day": 23,
    "name": "국제 강아지의 날",
    "englishName": "National Puppy Day",
    "flag": "🐶🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "꼬물꼬물 아기 강아지들의 순수함과 유기견 입양을 축하하는 날입니다.",
    "story": "국제 강아지의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Are My Sunshine",
        "artist": "Johnny Cash",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "햇살처럼 눈부신 강아지들"
      }
    ]
  },
  {
    "id": "h-0324",
    "month": 3,
    "day": 24,
    "name": "모든 사람은 가치있음의 날",
    "englishName": "Each Person is Worth Day",
    "flag": "🌟💖",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "존재 자체만으로도 소중하고 가치 있는 당신을 힘차게 응원하는 날입니다.",
    "story": "모든 사람은 가치있음의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Are Special",
        "artist": "Fred Rogers",
        "genre": "Pop / Curation",
        "youtubeId": "MWASeaYuHZo",
        "reason": "존재만으로 빛나는 당신"
      }
    ]
  },
  {
    "id": "h-0325",
    "month": 3,
    "day": 25,
    "name": "국제 와플의 날",
    "englishName": "International Waffle Day",
    "flag": "🧇🍯",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "격자무늬 와플 위에 생크림과 메이플 시럽, 딸기를 올려 먹는 스웨덴 전통 날입니다.",
    "story": "국제 와플의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sweet Creature",
        "artist": "Harry Styles",
        "genre": "Pop / Curation",
        "youtubeId": "8uD6s-X3590",
        "reason": "따끈한 와플 굽는 아침"
      }
    ]
  },
  {
    "id": "h-0326",
    "month": 3,
    "day": 26,
    "name": "에어맥스의 날",
    "englishName": "Nike Air Max Day",
    "flag": "👟☁️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "투명 에어 쿠션이 들어간 나이키 에어맥스 운동화를 신고 거리를 활보하는 날입니다.",
    "story": "에어맥스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Airplanes",
        "artist": "B.o.B ft. Hayley Williams",
        "genre": "Pop / Curation",
        "youtubeId": "kn6-c223DUU",
        "reason": "구름 위를 걷는 듯한 비트"
      }
    ]
  },
  {
    "id": "h-0327",
    "month": 3,
    "day": 27,
    "name": "어쿠스틱 소울의 날",
    "englishName": "Acoustic Soul Day",
    "flag": "🎸☕",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "통기타의 나무 울림과 감미로운 소울 보컬에 귀를 기울이는 힐링의 날입니다.",
    "story": "어쿠스틱 소울의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Put Your Records On",
        "artist": "Corinne Bailey Rae",
        "genre": "Pop / Curation",
        "youtubeId": "WKdtth_eB_k",
        "reason": "봄바람 부는 날의 어쿠스틱 소울"
      }
    ]
  },
  {
    "id": "h-0328",
    "month": 3,
    "day": 28,
    "name": "막대기에 꽂힌 음식의 날",
    "englishName": "Something on a Stick Day",
    "flag": "🍢🍡",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "핫도그, 닭꼬치, 탕후루, 꼬치어묵 등 꼬치 음식을 즐겁게 먹는 날입니다.",
    "story": "막대기에 꽂힌 음식의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar Sugar",
        "artist": "The Archies",
        "genre": "Pop / Curation",
        "youtubeId": "h9nE2spF_44",
        "reason": "막대 사탕처럼 달콤한 맛"
      }
    ]
  },
  {
    "id": "h-0329",
    "month": 3,
    "day": 29,
    "name": "전진을 위한 모자의 날",
    "englishName": "Cap Forward Day",
    "flag": "🧢🏃",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "야구 모자를 챙 앞으로 돌려쓰고 힘차게 앞을 향해 전진하는 날입니다.",
    "story": "전진을 위한 모자의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hall of Fame",
        "artist": "The Script ft. will.i.am",
        "genre": "Pop / Curation",
        "youtubeId": "mk48xRzuNvA",
        "reason": "앞을 향해 달리는 용기의 노래"
      }
    ]
  },
  {
    "id": "h-0330",
    "month": 3,
    "day": 30,
    "name": "연필의 날",
    "englishName": "National Pencil Day",
    "flag": "✏️📝",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1858년 지우개 달린 연필 특허를 기념하며 사각사각 손글씨를 쓰는 날입니다.",
    "story": "연필의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Write You a Song",
        "artist": "Jon Pardi",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "연필로 적어 내려가는 멜로디"
      }
    ]
  },
  {
    "id": "h-0331",
    "month": 3,
    "day": 31,
    "name": "에펠탑의 날",
    "englishName": "Eiffel Tower Day",
    "flag": "🗼🇫🇷",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1889년 파리 에펠탑의 준공을 기념하며 샹젤리제 거리의 낭만을 꿈꾸는 날입니다.",
    "story": "에펠탑의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "La Vie En Rose",
        "artist": "Edith Piaf",
        "genre": "Pop / Curation",
        "youtubeId": "q6M6yM2uCsc",
        "reason": "파리 에펠탑 아래 장밋빛 인생"
      }
    ]
  },
  {
    "id": "h-0401",
    "month": 4,
    "day": 1,
    "name": "사워도우의 날",
    "englishName": "Sourdough Bread Day",
    "flag": "🍞🥖",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "천연 효모로 오랜 시간 발효해 겉은 바삭하고 속은 쫄깃한 사워도우를 굽는 날입니다.",
    "story": "사워도우의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bread and Butter",
        "artist": "The Newbeats",
        "genre": "Pop / Curation",
        "youtubeId": "yYvkICbTZIQ",
        "reason": "고소한 빵 굽는 소리"
      }
    ]
  },
  {
    "id": "h-0402",
    "month": 4,
    "day": 2,
    "name": "페럿의 날",
    "englishName": "National Ferret Day",
    "flag": "🦡🤎",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "가늘고 긴 몸으로 쏙쏙 파고드는 장난꾸러기 페럿 친구들을 아끼는 날입니다.",
    "story": "페럿의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sneaky Snitch",
        "artist": "Kevin MacLeod",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "페럿의 살금살금 귀여운 장난"
      }
    ]
  },
  {
    "id": "h-0403",
    "month": 4,
    "day": 3,
    "name": "세계 수생 동물의 날",
    "englishName": "World Aquatic Animal Day",
    "flag": "🐬🌊",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "강과 바다에 살아가는 모든 수중 생물들의 깨끗한 서식지를 지키는 날입니다.",
    "story": "세계 수생 동물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Under the Sea (인어공주 OST)",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "GC_mV1IpjWA",
        "reason": "신비로운 바닷속 동물들의 파티"
      }
    ]
  },
  {
    "id": "h-0404",
    "month": 4,
    "day": 4,
    "name": "404 에러의 날",
    "englishName": "404 Error Day (4/4)",
    "flag": "💻🚫",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "인터넷 'Page Not Found 404'처럼 풀리지 않는 오류는 잊고 뇌를 리셋하는 날입니다.",
    "story": "404 에러의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Virtual Insanity",
        "artist": "Jamiroquai",
        "genre": "Pop / Curation",
        "youtubeId": "4JkIs37a2JE",
        "reason": "디지털 에러를 잊게 하는 그루브"
      }
    ]
  },
  {
    "id": "h-0405",
    "month": 4,
    "day": 5,
    "name": "캐러멜의 날",
    "englishName": "National Caramel Day",
    "flag": "🍮🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "달콤하고 쫀득하게 졸여낸 황금빛 수제 캐러멜을 맛보는 달콤한 날입니다.",
    "story": "캐러멜의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Caramel",
        "artist": "Suzanne Vega",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "부드러운 캐러멜의 향기"
      }
    ]
  },
  {
    "id": "h-0406",
    "month": 4,
    "day": 6,
    "name": "신선한 토마토의 날",
    "englishName": "Fresh Tomato Day",
    "flag": "🍅🥗",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새빨갛게 잘 익은 완숙 토마토에 바질과 올리브유를 둘러 먹는 건강한 날입니다.",
    "story": "신선한 토마토의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Livin' la Vida Loca",
        "artist": "Ricky Martin",
        "genre": "Pop / Curation",
        "youtubeId": "p47fEXGabaY",
        "reason": "붉은 토마토처럼 정열적인 라틴 팝"
      }
    ]
  },
  {
    "id": "h-0407",
    "month": 4,
    "day": 7,
    "name": "국제 비버의 날",
    "englishName": "International Beaver Day",
    "flag": "🦫🪵",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "나무를 깎아 튼튼한 댐을 지으며 숲의 습지를 가꾸는 성실한 비버의 날입니다.",
    "story": "국제 비버의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Build Me Up Buttercup",
        "artist": "The Foundations",
        "genre": "Pop / Curation",
        "youtubeId": "iol0B-P14qw",
        "reason": "차곡차곡 집을 짓는 비버의 노래"
      }
    ]
  },
  {
    "id": "h-0408",
    "month": 4,
    "day": 8,
    "name": "국제어린이 요가의 날",
    "englishName": "International Kids' Yoga Day",
    "flag": "🧘👧",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아이들과 함께 나비 자세, 고양이 자세를 취하며 몸과 마음을 펴는 날입니다.",
    "story": "국제어린이 요가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Breathe Me",
        "artist": "Sia",
        "genre": "Pop / Curation",
        "youtubeId": "ghPcYqn0G4o",
        "reason": "깊은 숨을 들이쉬고 내쉬며"
      }
    ]
  },
  {
    "id": "h-0409",
    "month": 4,
    "day": 9,
    "name": "유니콘의 날",
    "englishName": "National Unicorn Day",
    "flag": "🦄🌈",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "무지개 갈기와 마법의 뿔을 지닌 전설의 유니콘 동화를 꿈꾸는 날입니다.",
    "story": "유니콘의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rainbow",
        "artist": "Kacey Musgraves",
        "genre": "Pop / Curation",
        "youtubeId": "6OFv566icnh",
        "reason": "무지개 너머 유니콘이 사는 곳"
      }
    ]
  },
  {
    "id": "h-0410",
    "month": 4,
    "day": 10,
    "name": "한국 전기의 날",
    "englishName": "Korea Electricity Day",
    "flag": "⚡💡",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1887년 경복궁 건청궁에 우리나라 최초의 전등이 켜진 역사적인 날입니다.",
    "story": "한국 전기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Electric",
        "artist": "Katy Perry",
        "genre": "Pop / Curation",
        "youtubeId": "dF_n2vU3F4I",
        "reason": "번쩍이는 전기의 에너지"
      }
    ]
  },
  {
    "id": "h-0411",
    "month": 4,
    "day": 11,
    "name": "반려 동물의 날",
    "englishName": "National Pet Day",
    "flag": "🐕🐈",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "우리 집의 가장 소중한 가족, 모든 반려동물들에게 특별한 사랑을 전하는 날입니다.",
    "story": "반려 동물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You've Got a Friend in Me",
        "artist": "Randy Newman",
        "genre": "Pop / Curation",
        "youtubeId": "nMN4JZ8crVY",
        "reason": "영원한 단짝 반려동물"
      }
    ]
  },
  {
    "id": "h-0412",
    "month": 4,
    "day": 12,
    "name": "세계 햄스터의 날",
    "englishName": "World Hamster Day",
    "flag": "🐹🌻",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "볼주머니 가득 해바라기씨를 넣고 쳇바퀴를 달리는 깜찍한 햄스터의 날입니다.",
    "story": "세계 햄스터의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hampsterdance Song",
        "artist": "Hampton the Hampster",
        "genre": "Pop / Curation",
        "youtubeId": "4m1xGj5tUGE",
        "reason": "국민 햄스터 댄스송"
      }
    ]
  },
  {
    "id": "h-0413",
    "month": 4,
    "day": 13,
    "name": "스크래블 게임의 날",
    "englishName": "Scrabble Day",
    "flag": "🔤🎲",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "알파벳 타일을 조합해 십자말 단어를 만들어 점수를 내는 보드게임의 날입니다.",
    "story": "스크래블 게임의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wordplay",
        "artist": "Jason Mraz",
        "genre": "Pop / Curation",
        "youtubeId": "2eGWW8M_n6Y",
        "reason": "알파벳 퍼즐을 맞추는 경쾌함"
      }
    ]
  },
  {
    "id": "h-0414",
    "month": 4,
    "day": 14,
    "name": "세계 돌고래의 날",
    "englishName": "World Dolphin Day",
    "flag": "🐬🌊",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "푸른 파도를 가르며 높이 점프하는 바다의 천사 돌고래를 사랑하는 날입니다.",
    "story": "세계 돌고래의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Dolphin",
        "artist": "오마이걸 (OH MY GIRL)",
        "genre": "Pop / Curation",
        "youtubeId": "oaRTrX4KGio",
        "reason": "청량하게 튀어 오르는 돌고래 팝"
      }
    ]
  },
  {
    "id": "h-0415",
    "month": 4,
    "day": 15,
    "name": "빨래의 날",
    "englishName": "National Laundry Day",
    "flag": "🧺🫧",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "따스한 봄 햇살 아래 뽀송뽀송하게 마른 빨래 냄새를 맡는 상쾌한 날입니다.",
    "story": "빨래의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Clean Bandit - Rather Be",
        "artist": "Clean Bandit",
        "genre": "Pop / Curation",
        "youtubeId": "m-M1AtrxztU",
        "reason": "뽀송하고 상쾌한 세탁 완료"
      }
    ]
  },
  {
    "id": "h-0416",
    "month": 4,
    "day": 16,
    "name": "파자마 입고 일하기의 날",
    "englishName": "Wear Your Pajamas to Work Day",
    "flag": "🛌👔",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "편안한 잠옷 차림으로 침대나 소파에서 자유롭게 일하는 재택근무의 날입니다.",
    "story": "파자마 입고 일하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Lazy Song",
        "artist": "Bruno Mars",
        "genre": "Pop / Curation",
        "youtubeId": "fLexgOxsZu0",
        "reason": "파자마 입고 즐기는 재택의 맛"
      }
    ]
  },
  {
    "id": "h-0417",
    "month": 4,
    "day": 17,
    "name": "박쥐 감사의 날",
    "englishName": "Bat Appreciation Day",
    "flag": "🦇🌌",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "해충을 잡아먹고 꽃의 수분을 돕는 밤하늘의 익룡 박쥐의 소중함을 아는 날입니다.",
    "story": "박쥐 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bat Out of Hell",
        "artist": "Meat Loaf",
        "genre": "Pop / Curation",
        "youtubeId": "x7g_8V_o9i8",
        "reason": "밤하늘을 가르는 박쥐 록"
      }
    ]
  },
  {
    "id": "h-0418",
    "month": 4,
    "day": 18,
    "name": "벨로시랩터 인식의 날",
    "englishName": "Velociraptor Awareness Day",
    "flag": "🦖🌴",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "영화 <쥬라기 공원> 속 날렵하고 지능 높은 공룡 랩터를 기억하는 날입니다.",
    "story": "벨로시랩터 인식의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Jurassic Park Theme",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "D8zlUUrFK-M",
        "reason": "쥐라기 공원의 장엄한 공룡 테마"
      }
    ]
  },
  {
    "id": "h-0419",
    "month": 4,
    "day": 19,
    "name": "마늘의 날",
    "englishName": "National Garlic Day",
    "flag": "🧄🔥",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "한국인의 소울 식재료! 알리오 올리오와 갈릭 버터 바게트를 즐기는 날입니다.",
    "story": "마늘의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Garlic Bread",
        "artist": "Acoustic Pop",
        "genre": "Pop / Curation",
        "youtubeId": "OmjyjiLp0Gg",
        "reason": "풍미 가득한 마늘빵의 유혹"
      }
    ]
  },
  {
    "id": "h-0420",
    "month": 4,
    "day": 20,
    "name": "피자배달원 감사의 날",
    "englishName": "Pizza Delivery Driver Appreciation Day",
    "flag": "🛵🍕",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
    "description": "비가 오나 바람이 부나 따끈따끈한 피자를 집 앞까지 배달해 주시는 분들의 날입니다.",
    "story": "피자배달원 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "That's Amore",
        "artist": "Dean Martin",
        "genre": "Pop / Curation",
        "youtubeId": "OnFlx2304Hs",
        "reason": "도착한 피자 박스를 열 때"
      }
    ]
  },
  {
    "id": "h-0421",
    "month": 4,
    "day": 21,
    "name": "한국 과학의 날",
    "englishName": "Korea Science Day",
    "flag": "🔬🚀",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "물로켓을 쏘고 로봇을 만들며 과학 기술의 미래를 꿈꾸는 한국의 국경일입니다.",
    "story": "한국 과학의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Science",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "dvgZkm1xWPE",
        "reason": "우주와 과학을 향한 끝없는 탐구"
      }
    ]
  },
  {
    "id": "h-0422",
    "month": 4,
    "day": 22,
    "name": "세계 지구의 날",
    "englishName": "Earth Day",
    "flag": "🌍🌱",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "푸른 지구를 지키기 위해 불을 끄고 나무를 심는 범세계적 환경의 날입니다.",
    "story": "세계 지구의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Earth Song",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "XAi3VTSdTxU",
        "reason": "지구를 위한 마이클 잭슨의 대작"
      }
    ]
  },
  {
    "id": "h-0423",
    "month": 4,
    "day": 23,
    "name": "세계 책과 저작권의 날",
    "englishName": "World Book and Copyright Day",
    "flag": "📖🌹",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "셰익스피어와 세르반테스를 기리며 책을 사고 장미꽃을 선물하는 유네스코의 날입니다.",
    "story": "세계 책과 저작권의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Paperback Writer",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "yYvkICbTZIQ",
        "reason": "책과 작가를 노래하는 비틀즈"
      }
    ]
  },
  {
    "id": "h-0424",
    "month": 4,
    "day": 24,
    "name": "뉴키즈온더블락의 날",
    "englishName": "New Kids on the Block Day",
    "flag": "🕺📻",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "90년대 원조 보이밴드 NKOTB의 데뷔와 전설의 떼창을 추억하는 날입니다.",
    "story": "뉴키즈온더블락의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Step by Step",
        "artist": "New Kids on the Block",
        "genre": "Pop / Curation",
        "youtubeId": "ay6GjmiJTPM",
        "reason": "스텝 바이 스텝 90년대 댄스"
      }
    ]
  },
  {
    "id": "h-0425",
    "month": 4,
    "day": 25,
    "name": "세계 펭귄의 날",
    "englishName": "World Penguin Day",
    "flag": "🐧❄️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "남극 얼음 위를 뒤뚱뒤뚱 걸어 다니는 턱시도 신사 펭귄들을 지키는 날입니다.",
    "story": "세계 펭귄의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Penguin's Game",
        "artist": "Gelato",
        "genre": "Pop / Curation",
        "youtubeId": "k1-3zZ2sE8g",
        "reason": "귀여운 펭귄들의 뒤뚱뒤뚱 댄스"
      }
    ]
  },
  {
    "id": "h-0426",
    "month": 4,
    "day": 26,
    "name": "에일리언의 날",
    "englishName": "Alien Day (LV-426)",
    "flag": "👽🛸",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "SF 걸작 영화 <에일리언> 속 행성 LV-426을 기념하는 전 세계 SF 팬의 축제입니다.",
    "story": "에일리언의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Alien",
        "artist": "Britney Spears",
        "genre": "Pop / Curation",
        "youtubeId": "bESGLojXLTc",
        "reason": "우주 미지의 외계인을 향한 노래"
      }
    ]
  },
  {
    "id": "h-0427",
    "month": 4,
    "day": 27,
    "name": "젤리 곰의 날",
    "englishName": "Gummy Bear Day",
    "flag": "🧸🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "말랑말랑 쫀득한 하리보 곰 젤리를 색깔별로 씹어 먹는 달콤한 날입니다.",
    "story": "젤리 곰의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I'm a Gummy Bear",
        "artist": "Gummibär",
        "genre": "Pop / Curation",
        "youtubeId": "astISOttCQ0",
        "reason": "전 세계를 뒤흔든 구미베어 송"
      }
    ]
  },
  {
    "id": "h-0428",
    "month": 4,
    "day": 28,
    "name": "개구리 보호의 날",
    "englishName": "Save the Frogs Day",
    "flag": "🐸🌿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "연못 속 개굴개굴 노래하는 청개구리와 양서류를 보호하는 생태의 날입니다.",
    "story": "개구리 보호의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rainbow Connection (커밋 테마)",
        "artist": "Kermit the Frog",
        "genre": "Pop / Curation",
        "youtubeId": "WS3Lkc6Gzlk",
        "reason": "개구리 커밋이 부르는 희망의 노래"
      }
    ]
  },
  {
    "id": "h-0429",
    "month": 4,
    "day": 29,
    "name": "지퍼의 날",
    "englishName": "National Zipper Day",
    "flag": "🤐🧥",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1913년 현대식 지퍼 특허를 기리며 쓱- 올리고 내리는 편리함을 찬양하는 날입니다.",
    "story": "지퍼의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Zip-A-Dee-Doo-Dah",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "6b0ftfKFEJg",
        "reason": "경쾌하게 닫히는 지퍼처럼 상쾌한 날"
      }
    ]
  },
  {
    "id": "h-0430",
    "month": 4,
    "day": 30,
    "name": "마작의 날",
    "englishName": "National Mahjong Day",
    "flag": "🀄🎲",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "동서남북 풍패와 패를 짝지으며 두뇌 싸움을 즐기는 전통 마작의 날입니다.",
    "story": "마작의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Chinatown",
        "artist": "Wild Nothing",
        "genre": "Pop / Curation",
        "youtubeId": "4m1xGj5tUGE",
        "reason": "패를 섞는 흥미진진한 테이블"
      }
    ]
  },
  {
    "id": "h-0501",
    "month": 5,
    "day": 1,
    "name": "스쿨버스 운전사의 날",
    "englishName": "School Bus Driver Appreciation Day",
    "flag": "🚌💛",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "매일 아침 아이들의 등굣길을 안전하게 지켜주시는 노란 스쿨버스 기사님의 날입니다.",
    "story": "스쿨버스 운전사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wheels on the Bus",
        "artist": "Classic",
        "genre": "Pop / Curation",
        "youtubeId": "e_04ZrNroTo",
        "reason": "부릉부릉 달리는 노란 스쿨버스"
      }
    ]
  },
  {
    "id": "h-0502",
    "month": 5,
    "day": 2,
    "name": "해리포터의 날",
    "englishName": "International Harry Potter Day",
    "flag": "⚡🧙",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "호그와트 전투의 승리와 마법 세계를 기념하며 지팡이를 휘두르는 날입니다.",
    "story": "해리포터의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hedwig's Theme (해리포터 테마)",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "wtHra9tFISY",
        "reason": "호그와트 마법 학교의 신비로운 테마"
      }
    ]
  },
  {
    "id": "h-0503",
    "month": 5,
    "day": 3,
    "name": "한국 진돗개의 날",
    "englishName": "Jindo Dog Day",
    "flag": "🐕🇰🇷",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "충성심과 귀소본능의 상징인 천연기념물 백구와 황구 진돗개를 기리는 날입니다.",
    "story": "한국 진돗개의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "돌아와요 부산항에",
        "artist": "조용필",
        "genre": "Pop / Curation",
        "youtubeId": "Q7u2k5zJg_g",
        "reason": "주인을 찾아 먼 길을 돌아온 진돗개의 충성"
      }
    ]
  },
  {
    "id": "h-0504",
    "month": 5,
    "day": 4,
    "name": "스타워즈의 날",
    "englishName": "Star Wars Day (May the 4th)",
    "flag": "⚔️🌌",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"May the Force be with you!\" 전 세계 SF 팬들이 광선검을 켜는 날입니다.",
    "story": "스타워즈의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Star Wars Main Theme",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "_D0ZQPqeJkk",
        "reason": "은하계 최고의 SF 영화 테마"
      }
    ]
  },
  {
    "id": "h-0505",
    "month": 5,
    "day": 5,
    "name": "우주 비행사의 날",
    "englishName": "Astronaut Day",
    "flag": "👨‍🚀🚀",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "무중력 우주를 유영하며 푸른 지구를 바라보던 우주비행사들의 용기를 기리는 날입니다.",
    "story": "우주 비행사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Space Oddity",
        "artist": "David Bowie",
        "genre": "Pop / Curation",
        "youtubeId": "iYYRH4apXDo",
        "reason": "우주를 유영하는 톰 소령의 노래"
      }
    ]
  },
  {
    "id": "h-0506",
    "month": 5,
    "day": 6,
    "name": "과제 안하기의 날",
    "englishName": "No Homework Day",
    "flag": "🎒🙅",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "오늘 하루만큼은 교과서와 숙제를 덮고 친구들과 마음껏 뛰노는 학생들의 날입니다.",
    "story": "과제 안하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "School's Out",
        "artist": "Alice Cooper",
        "genre": "Pop / Curation",
        "youtubeId": "2Oo8QzDHimQ",
        "reason": "과제와 시험에서 해방되는 록"
      }
    ]
  },
  {
    "id": "h-0507",
    "month": 5,
    "day": 7,
    "name": "코스모폴리탄의 날",
    "englishName": "Cosmopolitan Day",
    "flag": "🍸👠",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "보드카에 크랜베리 주스와 라임을 넣은 루비빛 칵테일 코스모폴리탄의 날입니다.",
    "story": "코스모폴리탄의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sex and the City Theme",
        "artist": "Soundtrack",
        "genre": "Pop / Curation",
        "youtubeId": "IsPB5CPCMrg",
        "reason": "도심 속 우아한 칵테일 파티"
      }
    ]
  },
  {
    "id": "h-0508",
    "month": 5,
    "day": 8,
    "name": "콜라 마시기의 날",
    "englishName": "Have a Coke Day",
    "flag": "🥤🧊",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "얼음 가득 채운 유리잔에 톡 쏘는 탄산 콜라를 따라 시원하게 마시는 날입니다.",
    "story": "콜라 마시기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I'd Like to Buy the World a Coke",
        "artist": "The New Seekers",
        "genre": "Pop / Curation",
        "youtubeId": "1VM2eLhvsSM",
        "reason": "온 세상에 시원함을 전하는 콜라송"
      }
    ]
  },
  {
    "id": "h-0509",
    "month": 5,
    "day": 9,
    "name": "잃어버린 양말 기념의 날",
    "englishName": "Lost Sock Memorial Day",
    "flag": "🧦❓",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "세탁기 속으로 홀연히 사라져 짝을 잃어버린 한쪽 양말들을 추모하는 날입니다.",
    "story": "잃어버린 양말 기념의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Left and Right",
        "artist": "Charlie Puth ft. Jung Kook",
        "genre": "Pop / Curation",
        "youtubeId": "a7GITgqwDVg",
        "reason": "짝을 잃어버린 양말의 멜로디"
      }
    ]
  },
  {
    "id": "h-0510",
    "month": 5,
    "day": 10,
    "name": "바다의 날",
    "englishName": "World Ocean Day Prelude",
    "flag": "🌊🐋",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "끝없이 펼쳐진 에메랄드빛 푸른 바다의 고마움을 느끼는 힐링의 날입니다.",
    "story": "바다의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Beyond the Sea",
        "artist": "Bobby Darin",
        "genre": "Pop / Curation",
        "youtubeId": "m84BFb9m-vM",
        "reason": "수평선 너머 바다를 향한 스윙"
      }
    ]
  },
  {
    "id": "h-0511",
    "month": 5,
    "day": 11,
    "name": "먹고싶은 음식 먹기의 날",
    "englishName": "Eat What You Want Day",
    "flag": "🍕🍔",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "다이어트는 내일부터! 피자, 치킨, 떡볶이 먹고 싶은 음식을 마음껏 먹는 날입니다.",
    "story": "먹고싶은 음식 먹기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Yummy",
        "artist": "Justin Bieber",
        "genre": "Pop / Curation",
        "youtubeId": "8EJ3zbKTWQ8",
        "reason": "맛있는 음식 앞에 터지는 탄성"
      }
    ]
  },
  {
    "id": "h-0512",
    "month": 5,
    "day": 12,
    "name": "식물건강의 날",
    "englishName": "Plant Health Day",
    "flag": "🪴🌿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "초록빛 화분에 영양제를 주고 햇빛을 쬐어주며 식물의 건강을 돌보는 날입니다.",
    "story": "식물건강의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Plantasia",
        "artist": "Mort Garson",
        "genre": "Pop / Curation",
        "youtubeId": "IUVmcZ3456U",
        "reason": "식물이 들으면 무럭무럭 자라는 음악"
      }
    ]
  },
  {
    "id": "h-0513",
    "month": 5,
    "day": 13,
    "name": "탑건의 날",
    "englishName": "Top Gun Day",
    "flag": "✈️🕶️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "보잉 선글라스를 끼고 창공을 가르는 전투기 조종사 매버릭의 날입니다.",
    "story": "탑건의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Danger Zone",
        "artist": "Kenny Loggins",
        "genre": "Pop / Curation",
        "youtubeId": "siwpn14IE7E",
        "reason": "엔진 소리와 함께 폭발하는 록"
      }
    ]
  },
  {
    "id": "h-0514",
    "month": 5,
    "day": 14,
    "name": "버터밀크 쿠키의 날",
    "englishName": "Buttermilk Biscuit Day",
    "flag": "🧈🍪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "겉은 바삭하고 속은 촉촉한 갓 구운 버터 비스킷에 잼을 발라 먹는 날입니다.",
    "story": "버터밀크 쿠키의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Biscuits",
        "artist": "Kacey Musgraves",
        "genre": "Pop / Curation",
        "youtubeId": "u37RF5xKNq8",
        "reason": "고소한 비스킷을 굽는 포크송"
      }
    ]
  },
  {
    "id": "h-0515",
    "month": 5,
    "day": 15,
    "name": "꽃 선물의 날",
    "englishName": "Bring Flowers to Someone Day",
    "flag": "💐🌹",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "향기로운 꽃다발을 건네며 소중한 사람에게 미소를 선물하는 날입니다.",
    "story": "꽃 선물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Flowers",
        "artist": "Miley Cyrus",
        "genre": "Pop / Curation",
        "youtubeId": "G7KNmW9a75Y",
        "reason": "환한 꽃처럼 피어나는 마음"
      }
    ]
  },
  {
    "id": "h-0516",
    "month": 5,
    "day": 16,
    "name": "나무 사랑하기의 날",
    "englishName": "Love a Tree Day",
    "flag": "🌳🌲",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "큰 그늘을 내어주는 아름드리나무를 껴안고 피톤치드를 마시는 날입니다.",
    "story": "나무 사랑하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Tree Hugger",
        "artist": "Kimya Dawson",
        "genre": "Pop / Curation",
        "youtubeId": "O9MvdMqKvpU",
        "reason": "나무와 함께 호흡하는 힐링송"
      }
    ]
  },
  {
    "id": "h-0517",
    "month": 5,
    "day": 17,
    "name": "버섯 사냥의 날",
    "englishName": "Mushroom Hunting Day",
    "flag": "🍄🌲",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "촉촉한 봄비 내린 숲속에서 향긋한 표고, 송이버섯을 찾아 나서는 날입니다.",
    "story": "버섯 사냥의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Mushroom",
        "artist": "Can",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "신비로운 숲속 버섯의 향연"
      }
    ]
  },
  {
    "id": "h-0518",
    "month": 5,
    "day": 18,
    "name": "국제 박물관의 날",
    "englishName": "International Museum Day",
    "flag": "🏛️🏺",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "인류의 찬란한 역사와 유물을 감상하며 시간 여행을 떠나는 날입니다.",
    "story": "국제 박물관의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Night at the Museum Theme",
        "artist": "Alan Silvestri",
        "genre": "Pop / Curation",
        "youtubeId": "47E2tfK5QAg",
        "reason": "박물관이 살아 움직이는 밤"
      }
    ]
  },
  {
    "id": "h-0519",
    "month": 5,
    "day": 19,
    "name": "국제 악마 초코 케이크의 날",
    "englishName": "Devil's Food Cake Day",
    "flag": "🍫🍰",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "악마의 유혹처럼 진하고 꾸덕꾸덕한 다크 퍼지 초콜릿 케이크를 먹는 날입니다.",
    "story": "국제 악마 초코 케이크의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Devil Inside",
        "artist": "INXS",
        "genre": "Pop / Curation",
        "youtubeId": "h7P3X7DqS2E",
        "reason": "거부할 수 없는 초콜릿의 유혹"
      }
    ]
  },
  {
    "id": "h-0520",
    "month": 5,
    "day": 20,
    "name": "딸기따기의 날",
    "englishName": "Pick Strawberries Day",
    "flag": "🍓🧺",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "비닐하우스에서 빨갛게 잘 익은 달콤한 딸기를 바구니 가득 따는 날입니다.",
    "story": "딸기따기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Strawberry Fields Forever",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "HtUH9z_Oey8",
        "reason": "딸기밭에서 펼쳐지는 몽환의 멜로디"
      }
    ]
  },
  {
    "id": "h-0521",
    "month": 5,
    "day": 21,
    "name": "멋진 검의 날",
    "englishName": "Cool Sword Day",
    "flag": "⚔️🛡️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "엑스칼리버, 광선검 등 영웅들의 전설적인 검을 기리는 날입니다.",
    "story": "멋진 검의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Legend of Zelda Main Theme",
        "artist": "Koji Kondo",
        "genre": "Pop / Curation",
        "youtubeId": "NTa6Xbzfq1U",
        "reason": "용사의 검을 뽑아 드는 순간"
      }
    ]
  },
  {
    "id": "h-0522",
    "month": 5,
    "day": 22,
    "name": "셜록홈즈의 날",
    "englishName": "Sherlock Holmes Day",
    "flag": "🕵️‍♂️🔍",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "코난 도일의 생일을 기려 돋보기와 파이프 담배를 든 명탐정 셜록을 추억하는 날입니다.",
    "story": "셜록홈즈의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sherlock Theme (Discombobulate)",
        "artist": "Hans Zimmer",
        "genre": "Pop / Curation",
        "youtubeId": "27mB8verLK8",
        "reason": "베이커가 221B의 명탐정 추리 테마"
      }
    ]
  },
  {
    "id": "h-0523",
    "month": 5,
    "day": 23,
    "name": "세계 거북이의 날",
    "englishName": "World Turtle Day",
    "flag": "🐢🌊",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "느릿느릿 장수하는 바다거북과 육지거북의 서식지를 보호하는 날입니다.",
    "story": "세계 거북이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy Together",
        "artist": "The Turtles",
        "genre": "Pop / Curation",
        "youtubeId": "mRCe5L1imxg",
        "reason": "거북이 밴드가 노래하는 영원한 행복"
      }
    ]
  },
  {
    "id": "h-0524",
    "month": 5,
    "day": 24,
    "name": "국제 티아라의 날",
    "englishName": "International Tiara Day",
    "flag": "👑✨",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "머리 위에 반짝이는 티아라를 얹고 내가 바로 공주가 되는 날입니다.",
    "story": "국제 티아라의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Royals",
        "artist": "Lorde",
        "genre": "Pop / Curation",
        "youtubeId": "nlcIKh6sBtc",
        "reason": "우아하고 당당한 로열 바이브"
      }
    ]
  },
  {
    "id": "h-0525",
    "month": 5,
    "day": 25,
    "name": "탭 댄스의 날",
    "englishName": "National Tap Dance Day",
    "flag": "👞🎶",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신발 밑창의 쇠붙이로 경쾌한 리듬을 쪼개며 탭댄스를 추는 날입니다.",
    "story": "탭 댄스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Singin' in the Rain",
        "artist": "Gene Kelly",
        "genre": "Pop / Curation",
        "youtubeId": "D1ZYhVpdXbQ",
        "reason": "빗속에서 추는 경쾌한 탭댄스"
      }
    ]
  },
  {
    "id": "h-0526",
    "month": 5,
    "day": 26,
    "name": "블루베리 치즈케이크의 날",
    "englishName": "Blueberry Cheesecake Day",
    "flag": "🫐🧀",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "진한 크림치즈 위에 보랏빛 블루베리 콤포트를 듬뿍 얹어 먹는 날입니다.",
    "story": "블루베리 치즈케이크의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blueberry Eyes",
        "artist": "MAX ft. SUGA",
        "genre": "Pop / Curation",
        "youtubeId": "T1dAQN5QcZU",
        "reason": "달콤한 블루베리 빛 사랑"
      }
    ]
  },
  {
    "id": "h-0527",
    "month": 5,
    "day": 27,
    "name": "셀로판 테이프의 날",
    "englishName": "Cellophane Tape Day",
    "flag": "📦🩹",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "찢어진 종이를 감쪽같이 붙여주는 투명 스카치테이프의 고마움을 기리는 날입니다.",
    "story": "셀로판 테이프의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fix You",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "k4V3Mo61fJM",
        "reason": "상처받은 마음을 테이프처럼 감싸주는 곡"
      }
    ]
  },
  {
    "id": "h-0528",
    "month": 5,
    "day": 28,
    "name": "햄버거의 날",
    "englishName": "National Hamburger Day",
    "flag": "🍔🍟",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "육즙 터지는 소고기 패티와 치즈를 번 사이에 끼워 먹는 버거 축제의 날입니다.",
    "story": "햄버거의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cheeseburger in Paradise",
        "artist": "Jimmy Buffett",
        "genre": "Pop / Curation",
        "youtubeId": "G1k_d6mO7oU",
        "reason": "파라다이스에서 맛보는 햄버거"
      }
    ]
  },
  {
    "id": "h-0529",
    "month": 5,
    "day": 29,
    "name": "종이 클립의 날",
    "englishName": "Paperclip Day",
    "flag": "📎📄",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "흩어진 서류들을 하나로 깔끔하게 묶어주는 은색 종이 클립의 날입니다.",
    "story": "종이 클립의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hold On",
        "artist": "Justin Bieber",
        "genre": "Pop / Curation",
        "youtubeId": "lOrU0hCuocw",
        "reason": "흩어지지 않게 꽉 잡아주는 힘"
      }
    ]
  },
  {
    "id": "h-0530",
    "month": 5,
    "day": 30,
    "name": "꽃에 물주기의 날",
    "englishName": "Water a Flower Day",
    "flag": "🌸🚿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    "description": "물조리개를 들고 메마른 화분에 시원한 물을 주며 꽃을 피우는 날입니다.",
    "story": "꽃에 물주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lotus Flower",
        "artist": "Radiohead",
        "genre": "Pop / Curation",
        "youtubeId": "cfOa1a8hYP8",
        "reason": "꽃잎 위로 떨어지는 물방울"
      }
    ]
  },
  {
    "id": "h-0531",
    "month": 5,
    "day": 31,
    "name": "한국해양의 날",
    "englishName": "Korea Ocean Day",
    "flag": "⚓🌊",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "해양 산업의 발전과 푸른 삼면의 바다를 가꾸는 한국의 공식 국경일입니다.",
    "story": "한국해양의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "바다의 왕자",
        "artist": "박명수",
        "genre": "Pop / Curation",
        "youtubeId": "Q7u2k5zJg_g",
        "reason": "시원한 파도와 함께 부르는 바다송"
      }
    ]
  },
  {
    "id": "h-0601",
    "month": 6,
    "day": 1,
    "name": "국제공룡의 날",
    "englishName": "International Dinosaur Day",
    "flag": "🦖🦕",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "티라노사우루스와 브라키오사우루스가 살던 백악기 공룡 시대를 탐험하는 날입니다.",
    "story": "국제공룡의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Jurassic Park Theme",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "D8zlUUrFK-M",
        "reason": "거대한 공룡들이 살아 숨 쉬는 섬"
      }
    ]
  },
  {
    "id": "h-0602",
    "month": 6,
    "day": 2,
    "name": "치과의사를 사랑해의 날",
    "englishName": "I Love My Dentist Day",
    "flag": "🦷🪥",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "충치를 치료해 주고 하얗고 건강한 미소를 지켜주시는 치과의사 선생님의 날입니다.",
    "story": "치과의사를 사랑해의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Can't Feel My Face",
        "artist": "The Weeknd",
        "genre": "Pop / Curation",
        "youtubeId": "KEI4qS44ViI",
        "reason": "마취가 풀릴 때의 유쾌한 그루브"
      }
    ]
  },
  {
    "id": "h-0603",
    "month": 6,
    "day": 3,
    "name": "세계 자전거의 날",
    "englishName": "World Bicycle Day",
    "flag": "🚲💨",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "두 바퀴에 몸을 싣고 시원한 강바람을 맞으며 자전거 페달을 밟는 날입니다.",
    "story": "세계 자전거의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bicycle Race",
        "artist": "Queen",
        "genre": "Pop / Curation",
        "youtubeId": "GugsCdLHm-Q",
        "reason": "자전거를 타고 달리는 프레디 머큐리"
      }
    ]
  },
  {
    "id": "h-0604",
    "month": 6,
    "day": 4,
    "name": "고양이 안아주기의 날",
    "englishName": "Hug Your Cat Day",
    "flag": "🐱🫂",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "도도한 우리 집 냥이를 살포시 끌어안고 골골송을 듣는 날입니다.",
    "story": "고양이 안아주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "고양이",
        "artist": "선우정아 ft. IU",
        "genre": "Pop / Curation",
        "youtubeId": "w-yS9g-yT2k",
        "reason": "품에 안긴 냥이의 온기"
      }
    ]
  },
  {
    "id": "h-0605",
    "month": 6,
    "day": 5,
    "name": "열기구의 날",
    "englishName": "Hot Air Balloon Day",
    "flag": "🎈🌄",
    "isQuirky": true,
    "category": "quirky",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "거대한 풍선에 불꽃을 뿜으며 일출이 아름다운 카파도키아 하늘을 떠오르는 날입니다.",
    "story": "열기구의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Up Theme (Married Life)",
        "artist": "Michael Giacchino",
        "genre": "Pop / Curation",
        "youtubeId": "2eGWW8M_n6Y",
        "reason": "풍선을 타고 하늘 높이 날아가는 꿈"
      }
    ]
  },
  {
    "id": "h-0606",
    "month": 6,
    "day": 6,
    "name": "자동차 극장의 날",
    "englishName": "Drive-In Movie Day",
    "flag": "🚗🎬",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "차 안에서 팝콘을 먹으며 라디오 주파수를 맞추고 야외 스크린을 감상하는 날입니다.",
    "story": "자동차 극장의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Drive By",
        "artist": "Train",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "자동차 극장에서 펼쳐지는 로맨스"
      }
    ]
  },
  {
    "id": "h-0607",
    "month": 6,
    "day": 7,
    "name": "초콜릿 아이스크림의 날",
    "englishName": "Chocolate Ice Cream Day",
    "flag": "🍫🍦",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "진하고 달콤한 초코 아이스크림 콘을 핥아 먹으며 초여름 더위를 식히는 날입니다.",
    "story": "초콜릿 아이스크림의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ice Cream",
        "artist": "BLACKPINK & Selena Gomez",
        "genre": "Pop / Curation",
        "youtubeId": "vRXZj0DzXIA",
        "reason": "달콤하고 시원한 아이스크림 팝"
      }
    ]
  },
  {
    "id": "h-0608",
    "month": 6,
    "day": 8,
    "name": "세계 해양의 날",
    "englishName": "World Oceans Day",
    "flag": "🌊🐋",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "지구 표면의 70%를 덮고 있는 바다 생태계와 산호초를 보호하는 UN의 날입니다.",
    "story": "세계 해양의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ocean Eyes",
        "artist": "Billie Eilish",
        "genre": "Pop / Curation",
        "youtubeId": "viimfQi_pUw",
        "reason": "깊고 푸른 바다를 닮은 목소리"
      }
    ]
  },
  {
    "id": "h-0609",
    "month": 6,
    "day": 9,
    "name": "산호 삼각지대의 날",
    "englishName": "Coral Triangle Day",
    "flag": "🪸🐠",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "형형색색의 산호초와 열대어가 춤추는 바다의 오아시스를 지키는 날입니다.",
    "story": "산호 삼각지대의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Finding Nemo Theme",
        "artist": "Thomas Newman",
        "genre": "Pop / Curation",
        "youtubeId": "A3yCcXgbKrE",
        "reason": "산호초 사이를 헤엄치는 니모의 모험"
      }
    ]
  },
  {
    "id": "h-0610",
    "month": 6,
    "day": 10,
    "name": "볼펜의 날",
    "englishName": "Ballpoint Pen Day",
    "flag": "🖊️📄",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1943년 볼펜 특허를 기리며 종이 위를 부드럽게 미끄러지는 필기감을 즐기는 날입니다.",
    "story": "볼펜의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Write You a Song",
        "artist": "Jon Pardi",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "볼펜으로 써 내려가는 편지"
      }
    ]
  },
  {
    "id": "h-0611",
    "month": 6,
    "day": 11,
    "name": "국제 스라소니의 날",
    "englishName": "International Lynx Day",
    "flag": "🐱❄️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "귀 끝에 붓 같은 털이 쫑긋 솟은 신비로운 숲의 맹수 스라소니를 기리는 날입니다.",
    "story": "국제 스라소니의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Eye of the Tiger",
        "artist": "Survivor",
        "genre": "Pop / Curation",
        "youtubeId": "btPJPFnesV4",
        "reason": "스라소니의 날카롭고 민첩한 눈빛"
      }
    ]
  },
  {
    "id": "h-0612",
    "month": 6,
    "day": 12,
    "name": "슈퍼맨의 날",
    "englishName": "Superman Day",
    "flag": "🦸‍♂️🦸",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "붉은 망토를 휘날리며 하늘을 날아 세상을 구하는 불멸의 영웅 슈퍼맨의 날입니다.",
    "story": "슈퍼맨의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Superman Theme",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "e9vrfEoc8_g",
        "reason": "가슴을 웅장하게 만드는 히어로의 행진"
      }
    ]
  },
  {
    "id": "h-0613",
    "month": 6,
    "day": 13,
    "name": "세계 소프트볼의 날",
    "englishName": "World Softball Day",
    "flag": "🥎⚾",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "커다란 노란 공을 힘차게 배트로 치고 다이아몬드를 달리는 소프트볼의 날입니다.",
    "story": "세계 소프트볼의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Centerfield",
        "artist": "John Fogerty",
        "genre": "Pop / Curation",
        "youtubeId": "04854XqcfCY",
        "reason": "홈런을 날리고 베이스를 도는 쾌감"
      }
    ]
  },
  {
    "id": "h-0614",
    "month": 6,
    "day": 14,
    "name": "딸기쇼트 케이크의 날",
    "englishName": "Strawberry Shortcake Day",
    "flag": "🍰🍓",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "폭신한 스펀지케이크 사이에 새하얀 생크림과 생딸기를 얹어 먹는 날입니다.",
    "story": "딸기쇼트 케이크의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Strawberry Shortcake",
        "artist": "Melanie Martinez",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "딸기 생크림 케이크의 달콤함"
      }
    ]
  },
  {
    "id": "h-0615",
    "month": 6,
    "day": 15,
    "name": "세계 바람의 날",
    "englishName": "Global Wind Day",
    "flag": "💨🪁",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "풍력 발전과 지구를 식혀주는 상쾌한 바람의 에너지를 축하하는 날입니다.",
    "story": "세계 바람의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blowin' in the Wind",
        "artist": "Bob Dylan",
        "genre": "Pop / Curation",
        "youtubeId": "vWwgrjjIMXA",
        "reason": "바람만이 알고 있는 인류의 대답"
      }
    ]
  },
  {
    "id": "h-0616",
    "month": 6,
    "day": 16,
    "name": "신선한 채소의 날",
    "englishName": "Fresh Veggies Day",
    "flag": "🥦🥕",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아삭아삭한 파프리카, 오이, 브로콜리를 쌈장에 찍어 먹는 비타민의 날입니다.",
    "story": "신선한 채소의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Vegetables",
        "artist": "The Beach Boys",
        "genre": "Pop / Curation",
        "youtubeId": "iol0B-P14qw",
        "reason": "비치보이스가 노래하는 아삭한 채소"
      }
    ]
  },
  {
    "id": "h-0617",
    "month": 6,
    "day": 17,
    "name": "채소 먹기의 날",
    "englishName": "Eat Your Vegetables Day",
    "flag": "🥗🥒",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신선한 그린 샐러드 볼을 한 그릇 뚝딱 비우며 몸을 가볍게 정화하는 날입니다.",
    "story": "채소 먹기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Green Salad Pop",
        "artist": "Indie Acoustic",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "몸이 건강해지는 상큼한 샐러드"
      }
    ]
  },
  {
    "id": "h-0618",
    "month": 6,
    "day": 18,
    "name": "국제 피크닉의 날",
    "englishName": "International Picnic Day",
    "flag": "🧺🥪",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "체크무늬 돗자리를 펴고 샌드위치와 과일을 나눠 먹는 완벽한 초여름 소풍날입니다.",
    "story": "국제 피크닉의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sunday Morning",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "S2Cti12XBw4",
        "reason": "잔디밭에 누워 즐기는 소풍"
      }
    ]
  },
  {
    "id": "h-0619",
    "month": 6,
    "day": 19,
    "name": "마티니의 날",
    "englishName": "National Martini Day",
    "flag": "🍸🫒",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "진과 베르무트에 올리브를 퐁당 빠뜨린 칵테일의 제왕 마티니를 음미하는 날입니다.",
    "story": "마티니의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "James Bond Theme (007)",
        "artist": "Monty Norman",
        "genre": "Pop / Curation",
        "youtubeId": "ye8KvYKn9-0",
        "reason": "\"젓지 말고 흔들어서(Shaken, not stirred)\""
      }
    ]
  },
  {
    "id": "h-0620",
    "month": 6,
    "day": 20,
    "name": "세계 테니스의 날",
    "englishName": "World Tennis Day",
    "flag": "🎾👟",
    "isQuirky": true,
    "category": "quirky",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "윔블던 잔디 코트에서 랠리를 주고받으며 스매시를 날리는 테니스의 날입니다.",
    "story": "세계 테니스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Match Point Theme",
        "artist": "Classic",
        "genre": "Pop / Curation",
        "youtubeId": "04854XqcfCY",
        "reason": "팽팽한 랠리의 긴장감과 열정"
      }
    ]
  },
  {
    "id": "h-0621",
    "month": 6,
    "day": 21,
    "name": "세계 음악의 날",
    "englishName": "World Music Day",
    "flag": "🎸🎷",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "낮이 가장 긴 하지, 거리마다 악기를 든 음악가들이 나와 연주하는 축제입니다.",
    "story": "세계 음악의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "September",
        "artist": "Earth, Wind & Fire",
        "genre": "Pop / Curation",
        "youtubeId": "Gs069dndIYk",
        "reason": "전 세계가 춤추는 음악의 환희"
      }
    ]
  },
  {
    "id": "h-0622",
    "month": 6,
    "day": 22,
    "name": "키스의 날",
    "englishName": "Kissing Day Prelude",
    "flag": "💋💕",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "사랑하는 연인과 달콤한 입맞춤을 나누며 마음을 확인하는 로맨틱한 날입니다.",
    "story": "키스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kiss Me",
        "artist": "Sixpence None the Richer",
        "genre": "Pop / Curation",
        "youtubeId": "8N-qO3sPMjc",
        "reason": "반딧불이 춤추는 밤하늘 첫 입맞춤"
      }
    ]
  },
  {
    "id": "h-0623",
    "month": 6,
    "day": 23,
    "name": "타자기의 날",
    "englishName": "Typewriter Day",
    "flag": "⌨️📜",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1868년 타자기 특허를 기리며 탁-탁- 땡! 활자가 종이를 치는 아날로그 소리를 듣는 날입니다.",
    "story": "타자기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Typewriter",
        "artist": "Leroy Anderson",
        "genre": "Pop / Curation",
        "youtubeId": "G4nX0X4vmUU",
        "reason": "타자기 소리로 작곡된 경쾌한 클래식"
      }
    ]
  },
  {
    "id": "h-0624",
    "month": 6,
    "day": 24,
    "name": "한여름의 날 (미드소마)",
    "englishName": "Midsummer Day",
    "flag": "🌸☀️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "북유럽에서 백야를 즐기며 화관을 쓰고 폴 주위에서 춤추는 하지 축제입니다.",
    "story": "한여름의 날 (미드소마)을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Dancing Queen",
        "artist": "ABBA",
        "genre": "Pop / Curation",
        "youtubeId": "xFLx756dF4o",
        "reason": "모두가 화관을 쓰고 춤추는 밤"
      }
    ]
  },
  {
    "id": "h-0625",
    "month": 6,
    "day": 25,
    "name": "국제 항해사의 날",
    "englishName": "Day of the Seafarer",
    "flag": "⚓🧭",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "거친 대양을 가르며 물류와 교역의 뱃길을 여는 모든 선원들의 노고를 기리는 날입니다.",
    "story": "국제 항해사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wellerman (Sea Shanty)",
        "artist": "Nathan Evans",
        "genre": "Pop / Curation",
        "youtubeId": "qP-7GNoDJ5c",
        "reason": "뱃사람들의 우렁찬 항해 합창"
      }
    ]
  },
  {
    "id": "h-0626",
    "month": 6,
    "day": 26,
    "name": "세계 냉장고의 날",
    "englishName": "World Refrigeration Day",
    "flag": "🧊❄️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "더운 여름 음식을 신선하게 보관하고 얼음을 얼려주는 냉장고의 은혜에 감사하는 날입니다.",
    "story": "세계 냉장고의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ice Ice Baby",
        "artist": "Vanilla Ice",
        "genre": "Pop / Curation",
        "youtubeId": "rog8ou-ZepE",
        "reason": "얼음처럼 쿨하고 시원한 힙합"
      }
    ]
  },
  {
    "id": "h-0627",
    "month": 6,
    "day": 27,
    "name": "선글라스의 날",
    "englishName": "National Sunglasses Day",
    "flag": "🕶️☀️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "눈부신 자외선을 차단하고 시크한 패션을 완성하는 선글라스 데이입니다.",
    "story": "선글라스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cheap Sunglasses",
        "artist": "ZZ Top",
        "genre": "Pop / Curation",
        "youtubeId": "p_24Sptp2TQ",
        "reason": "선글라스를 끼고 거리를 누비는 멋"
      }
    ]
  },
  {
    "id": "h-0628",
    "month": 6,
    "day": 28,
    "name": "큰 꿈의 날",
    "englishName": "Dream Big Day",
    "flag": "🌌✨",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "남들의 시선에 갇히지 않고 내 안의 가장 원대한 꿈을 펼쳐보는 날입니다.",
    "story": "큰 꿈의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hall of Fame",
        "artist": "The Script",
        "genre": "Pop / Curation",
        "youtubeId": "mk48xRzuNvA",
        "reason": "세상의 주인공이 되는 큰 꿈"
      }
    ]
  },
  {
    "id": "h-0629",
    "month": 6,
    "day": 29,
    "name": "카메라의 날",
    "englishName": "Camera Day",
    "flag": "📸🎞️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "찰칵! 셔터를 누르며 소중한 이 순간을 영원한 프레임 속에 담는 날입니다.",
    "story": "카메라의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Picture Book",
        "artist": "The Kinks",
        "genre": "Pop / Curation",
        "youtubeId": "nSDgHBxUbVQ",
        "reason": "사진첩을 넘기며 만나는 추억"
      }
    ]
  },
  {
    "id": "h-0630",
    "month": 6,
    "day": 30,
    "name": "유성 관측의 날",
    "englishName": "Meteor Watch Day",
    "flag": "🌠🌌",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "밤하늘을 가르며 떨어지는 별똥별을 보며 세 가지 소원을 비는 낭만의 밤입니다.",
    "story": "유성 관측의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Counting Stars",
        "artist": "OneRepublic",
        "genre": "Pop / Curation",
        "youtubeId": "hT_nvWreIhg",
        "reason": "별을 세며 소망을 그리는 밤"
      }
    ]
  },
  {
    "id": "h-0701",
    "month": 7,
    "day": 1,
    "name": "국제 농담의 날",
    "englishName": "International Joke Day",
    "flag": "🃏😂",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "배꼽 잡는 유머와 썰렁한 아재개그로 친구들을 빵 터뜨리는 웃음의 날입니다.",
    "story": "국제 농담의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Never Gonna Give You Up",
        "artist": "Rick Astley",
        "genre": "Pop / Curation",
        "youtubeId": "dQw4w9WgXcQ",
        "reason": "농담과 낚시의 상징 릭롤"
      }
    ]
  },
  {
    "id": "h-0702",
    "month": 7,
    "day": 2,
    "name": "세계 UFO의 날",
    "englishName": "World UFO Day",
    "flag": "🛸👽",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1947년 로즈웰 사건을 기리며 외계 비행물체와 우주 생명체를 상상해보는 날입니다.",
    "story": "세계 UFO의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Starman",
        "artist": "David Bowie",
        "genre": "Pop / Curation",
        "youtubeId": "sI66hcu9fVU",
        "reason": "하늘 저편에서 날아온 우주인"
      }
    ]
  },
  {
    "id": "h-0703",
    "month": 7,
    "day": 3,
    "name": "콩 먹기의 날",
    "englishName": "Eat Your Beans Day",
    "flag": "🫘🍲",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "단백질 가득한 완두콩, 강낭콩, 병아리콩 요리로 건강을 챙기는 날입니다.",
    "story": "콩 먹기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Beans and Cornbread",
        "artist": "Louis Jordan",
        "genre": "Pop / Curation",
        "youtubeId": "k1-3zZ2sE8g",
        "reason": "신나는 콩 요리 재즈"
      }
    ]
  },
  {
    "id": "h-0704",
    "month": 7,
    "day": 4,
    "name": "이상한 나라의 앨리스의 날",
    "englishName": "Alice in Wonderland Day",
    "flag": "🐇🫖",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "회중시계를 든 흰 토끼를 따라 토끼굴로 떨어지는 앨리스의 모험의 날입니다.",
    "story": "이상한 나라의 앨리스의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "White Rabbit",
        "artist": "Jefferson Airplane",
        "genre": "Pop / Curation",
        "youtubeId": "WANNqr-vcx0",
        "reason": "이상한 나라로 떠나는 사이키델릭 록"
      }
    ]
  },
  {
    "id": "h-0705",
    "month": 7,
    "day": 5,
    "name": "하와이의 날",
    "englishName": "Hawaii Day",
    "flag": "🌺🏝️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "하와이안 셔츠를 입고 알로하 인사를 건네며 우쿨렐레 선율을 듣는 날입니다.",
    "story": "하와이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Somewhere Over the Rainbow (Ukulele)",
        "artist": "Israel Kamakawiwo'ole",
        "genre": "Pop / Curation",
        "youtubeId": "V1bFr2KGbqI",
        "reason": "하와이 바다의 영혼을 담은 우쿨렐레"
      }
    ]
  },
  {
    "id": "h-0706",
    "month": 7,
    "day": 6,
    "name": "웹 운영자에게 점심 사주는 날",
    "englishName": "Take Your Webmaster to Lunch Day",
    "flag": "💻🍔",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "서버 장애를 막고 사이트를 지켜주는 고마운 개발자와 웹마스터에게 맛있는 밥을 사는 날입니다.",
    "story": "웹 운영자에게 점심 사주는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Technologic",
        "artist": "Daft Punk",
        "genre": "Pop / Curation",
        "youtubeId": "D8K90hX4PrE",
        "reason": "밤낮으로 코딩하는 개발자들의 비트"
      }
    ]
  },
  {
    "id": "h-0707",
    "month": 7,
    "day": 7,
    "name": "락앤롤의 날",
    "englishName": "Rock 'n' Roll Day",
    "flag": "🎸⚡",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "앰프를 울리는 일렉기타 리프와 드럼 비트에 몸을 던지는 록 스피릿의 날입니다.",
    "story": "락앤롤의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Johnny B. Goode",
        "artist": "Chuck Berry",
        "genre": "Pop / Curation",
        "youtubeId": "T38v3-SSfcw",
        "reason": "록앤롤의 전설적인 오프닝"
      }
    ]
  },
  {
    "id": "h-0708",
    "month": 7,
    "day": 8,
    "name": "세계 작가의 날",
    "englishName": "Be a Kid Again / Writer's Day",
    "flag": "✍️📚",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "머릿속 상상력을 글과 이야기로 풀어내는 전 세계 작가와 스토리텔러의 날입니다.",
    "story": "세계 작가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Everyday I Write the Book",
        "artist": "Elvis Costello",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "매일 책을 쓰듯 살아가는 인생"
      }
    ]
  },
  {
    "id": "h-0709",
    "month": 7,
    "day": 9,
    "name": "설탕쿠키의 날",
    "englishName": "National Sugar Cookie Day",
    "flag": "🍪✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "하얀 설탕 가루가 반짝이는 바삭하고 부드러운 슈가 쿠키를 먹는 날입니다.",
    "story": "설탕쿠키의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar, Sugar",
        "artist": "The Archies",
        "genre": "Pop / Curation",
        "youtubeId": "h9nE2spF_44",
        "reason": "설탕 가루처럼 사르르 녹는 팝"
      }
    ]
  },
  {
    "id": "h-0710",
    "month": 7,
    "day": 10,
    "name": "아기 고양이의 날",
    "englishName": "National Kitten Day",
    "flag": "🐱🍼",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "솜방망이 발과 호기심 가득한 눈빛을 지닌 아기 냥이들의 날입니다.",
    "story": "아기 고양이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Soft Kitty",
        "artist": "Big Bang Theory",
        "genre": "Pop / Curation",
        "youtubeId": "w-yS9g-yT2k",
        "reason": "새근새근 잠든 아기 고양이 자장가"
      }
    ]
  },
  {
    "id": "h-0711",
    "month": 7,
    "day": 11,
    "name": "수영장의 날",
    "englishName": "National Swimming Pool Day",
    "flag": "🏊‍♂️💦",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "푸른 풀장에 첨벙 뛰어들어 물장구를 치고 튜브를 타는 날입니다.",
    "story": "수영장의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Swimming Pools (Drank)",
        "artist": "Kendrick Lamar",
        "genre": "Pop / Curation",
        "youtubeId": "B5YNiCfWC3A",
        "reason": "시원한 풀장의 비트"
      }
    ]
  },
  {
    "id": "h-0712",
    "month": 7,
    "day": 12,
    "name": "젤리디저트 먹기의 날",
    "englishName": "Eat Jell-O Day",
    "flag": "🍮🍓",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "탱글탱글 흔들리는 알록달록 과일 젤리를 숟가락으로 떠먹는 날입니다.",
    "story": "젤리디저트 먹기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Jell-O Song",
        "artist": "Classic Jingle",
        "genre": "Pop / Curation",
        "youtubeId": "astISOttCQ0",
        "reason": "탱글탱글 젤리의 유쾌함"
      }
    ]
  },
  {
    "id": "h-0713",
    "month": 7,
    "day": 13,
    "name": "국제 돌의 날",
    "englishName": "International Rock Day",
    "flag": "🪨🗿",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "자연이 수억 년에 걸쳐 빚어낸 반려돌과 조약돌의 묵직함을 감상하는 날입니다.",
    "story": "국제 돌의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Like a Rolling Stone",
        "artist": "Bob Dylan",
        "genre": "Pop / Curation",
        "youtubeId": "IwOfCgkyNT0",
        "reason": "구르는 돌처럼 자유로운 영혼"
      }
    ]
  },
  {
    "id": "h-0714",
    "month": 7,
    "day": 14,
    "name": "세계 범고래의 날",
    "englishName": "World Orca Day",
    "flag": "🐋🖤",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "바다의 최상위 포식자이자 무리 지어 항해하는 영리한 범고래의 날입니다.",
    "story": "세계 범고래의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Free Willy Theme (Will You Be There)",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "jQY_bCWDWM4",
        "reason": "프리 윌리의 감동적인 점프"
      }
    ]
  },
  {
    "id": "h-0715",
    "month": 7,
    "day": 15,
    "name": "지렁이 젤리의 날",
    "englishName": "Gummi Worm Day",
    "flag": "🪱🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "꿈틀꿈틀 지렁이 모양의 새콤달콤한 구미 젤리를 늘려 먹는 날입니다.",
    "story": "지렁이 젤리의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I'm a Gummy Bear",
        "artist": "Gummibär",
        "genre": "Pop / Curation",
        "youtubeId": "astISOttCQ0",
        "reason": "쫀득쫀득 젤리 파티"
      }
    ]
  },
  {
    "id": "h-0716",
    "month": 7,
    "day": 16,
    "name": "기니피그 감사의 날",
    "englishName": "Guinea Pig Appreciation Day",
    "flag": "🐹🥬",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"꾸잉꾸잉!\" 소리를 내며 상추를 갉아먹는 귀여운 기니피그의 날입니다.",
    "story": "기니피그 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy Guinea",
        "artist": "Acoustic",
        "genre": "Pop / Curation",
        "youtubeId": "4m1xGj5tUGE",
        "reason": "기니피그의 귀여운 울음소리"
      }
    ]
  },
  {
    "id": "h-0717",
    "month": 7,
    "day": 17,
    "name": "세계 정의의 날",
    "englishName": "World Day for International Justice",
    "flag": "⚖️🏛️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "공정함과 정의가 살아 숨 쉬는 세상을 기리는 국제 기념일입니다.",
    "story": "세계 정의의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blowin' in the Wind",
        "artist": "Bob Dylan",
        "genre": "Pop / Curation",
        "youtubeId": "vWwgrjjIMXA",
        "reason": "정의와 평화를 향한 질문"
      }
    ]
  },
  {
    "id": "h-0718",
    "month": 7,
    "day": 18,
    "name": "사워 캔디의 날",
    "englishName": "Sour Candy Day",
    "flag": "🍋🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "입에 넣는 순간 침이 꼴깍 고이고 눈이 번쩍 뜨이는 시큼한 캔디의 날입니다.",
    "story": "사워 캔디의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sour Candy",
        "artist": "Lady Gaga & BLACKPINK",
        "genre": "Pop / Curation",
        "youtubeId": "fnPn6At3b28",
        "reason": "새콤하고 톡 쏘는 걸크러시"
      }
    ]
  },
  {
    "id": "h-0719",
    "month": 7,
    "day": 19,
    "name": "풋볼의 날",
    "englishName": "National Football Day",
    "flag": "🏈🏟️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "터치다운을 향해 온몸으로 돌진하는 미국 풋볼의 열기를 즐기는 날입니다.",
    "story": "풋볼의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "All My Rowdy Friends",
        "artist": "Hank Williams Jr.",
        "genre": "Pop / Curation",
        "youtubeId": "04854XqcfCY",
        "reason": "경기장을 뒤흔드는 응원 함성"
      }
    ]
  },
  {
    "id": "h-0720",
    "month": 7,
    "day": 20,
    "name": "달의 날",
    "englishName": "Space Exploration / Moon Day",
    "flag": "🌕🚀",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "1969년 아폴로 11호의 인류 최초 달 착륙을 기념하며 보름달을 보는 날입니다.",
    "story": "달의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fly Me to the Moon",
        "artist": "Frank Sinatra",
        "genre": "Pop / Curation",
        "youtubeId": "ZEcqHA7dbwM",
        "reason": "달을 향해 날아가는 스윙 재즈"
      }
    ]
  },
  {
    "id": "h-0721",
    "month": 7,
    "day": 21,
    "name": "정크 푸드의 날",
    "englishName": "National Junk Food Day",
    "flag": "🍟🍕",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "감자칩, 탄산음료, 팝콘, 핫도그를 펼쳐놓고 먹는 길티 플레저의 날입니다.",
    "story": "정크 푸드의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Eat It",
        "artist": "Weird Al Yankovic",
        "genre": "Pop / Curation",
        "youtubeId": "ZcJjMnHoIBI",
        "reason": "비트잇을 패러디한 유쾌한 먹방송"
      }
    ]
  },
  {
    "id": "h-0722",
    "month": 7,
    "day": 22,
    "name": "망고의 날",
    "englishName": "National Mango Day",
    "flag": "🥭🍹",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "진노랑 달콤한 과즙이 뚝뚝 떨어지는 열대 망고 빙수를 먹는 날입니다.",
    "story": "망고의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Mango Tree",
        "artist": "Zac Brown Band ft. Sara Bareilles",
        "genre": "Pop / Curation",
        "youtubeId": "E07s5ZYygMg",
        "reason": "망고 나무 그늘 아래 여유"
      }
    ]
  },
  {
    "id": "h-0723",
    "month": 7,
    "day": 23,
    "name": "스프링클의 날",
    "englishName": "National Sprinkle Day",
    "flag": "🧁✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "도넛과 아이스크림 위에 무지갯빛 스프링클 사탕가루를 흩뿌리는 날입니다.",
    "story": "스프링클의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "09R8_2nJtjg",
        "reason": "반짝반짝 뿌려지는 달콤함"
      }
    ]
  },
  {
    "id": "h-0724",
    "month": 7,
    "day": 24,
    "name": "드라이브 스루의 날",
    "englishName": "Drive-Thru Day",
    "flag": "🚗🍔",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "차에서 내리지 않고 창문을 열어 버거와 커피를 픽업하는 날입니다.",
    "story": "드라이브 스루의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fast Car",
        "artist": "Tracy Chapman",
        "genre": "Pop / Curation",
        "youtubeId": "DwrHwZyFN1g",
        "reason": "창문을 열고 달리는 드라이브"
      }
    ]
  },
  {
    "id": "h-0725",
    "month": 7,
    "day": 25,
    "name": "국제 빨간신발의 날",
    "englishName": "National Red Shoe Day",
    "flag": "👠👠",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "오즈의 마법사 도로시처럼 매혹적인 빨간 구두를 신고 걸어보는 날입니다.",
    "story": "국제 빨간신발의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Red Shoes",
        "artist": "아이유 (IU)",
        "genre": "Pop / Curation",
        "youtubeId": "Q0fvBoQYdys",
        "reason": "빨간 구두를 신으면 멈출 수 없는 춤"
      }
    ]
  },
  {
    "id": "h-0726",
    "month": 7,
    "day": 26,
    "name": "강아지 사진의 날",
    "englishName": "National Dog Photography Day",
    "flag": "📸🐶",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "꼬리를 흔드는 우리 집 댕댕이의 인생샷을 찰칵 찍어 자랑하는 날입니다.",
    "story": "강아지 사진의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Are My Sunshine",
        "artist": "Johnny Cash",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "카메라를 바라보는 천사 같은 얼굴"
      }
    ]
  },
  {
    "id": "h-0727",
    "month": 7,
    "day": 27,
    "name": "잠꾸러기의 날",
    "englishName": "Take a Nap Day / Sleepyhead",
    "flag": "😴🛌",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "에어컨 틀고 이불 폭 덮은 채 꿀맛 같은 낮잠을 즐기는 잠꾸러기의 날입니다.",
    "story": "잠꾸러기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Golden Slumbers",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "1e_7yJbE-YQ",
        "reason": "달콤한 낮잠을 위한 자장가"
      }
    ]
  },
  {
    "id": "h-0728",
    "month": 7,
    "day": 28,
    "name": "축구의 날",
    "englishName": "Soccer Day",
    "flag": "⚽🥅",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "녹색 잔디 위에서 골대를 향해 슛을 날리는 축구 마니아들의 축제입니다.",
    "story": "축구의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Waka Waka (This Time for Africa)",
        "artist": "Shakira",
        "genre": "Pop / Curation",
        "youtubeId": "pRpeEdMmmQ0",
        "reason": "심장을 뛰게 하는 월드 축구 찬가"
      }
    ]
  },
  {
    "id": "h-0729",
    "month": 7,
    "day": 29,
    "name": "국제 호랑이의 날",
    "englishName": "International Tiger Day",
    "flag": "🐅🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "용맹한 줄무늬를 뽐내는 백두산 호랑이와 멸종위기 호랑이를 지키는 날입니다.",
    "story": "국제 호랑이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Roar",
        "artist": "Katy Perry",
        "genre": "Pop / Curation",
        "youtubeId": "CevxZvSJLk8",
        "reason": "호랑이의 용맹한 포효"
      }
    ]
  },
  {
    "id": "h-0730",
    "month": 7,
    "day": 30,
    "name": "치즈 케이크의 날",
    "englishName": "National Cheesecake Day",
    "flag": "🧀🍰",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "뉴욕 스타일의 꾸덕꾸덕하고 부드러운 치즈케이크를 포크로 잘라먹는 날입니다.",
    "story": "치즈 케이크의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cheesecake",
        "artist": "Acoustic Pop",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "입안 가득 차오르는 진한 치즈 풍미"
      }
    ]
  },
  {
    "id": "h-0731",
    "month": 7,
    "day": 31,
    "name": "아보카도의 날",
    "englishName": "National Avocado Day",
    "flag": "🥑🥪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "숲속의 버터 아보카도를 으깨어 과카몰리와 토스트를 만들어 먹는 날입니다.",
    "story": "아보카도의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Avocado",
        "artist": "Indie Bossa Nova",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "부드럽고 고소한 아보카도 브런치"
      }
    ]
  },
  {
    "id": "h-0801",
    "month": 8,
    "day": 1,
    "name": "공놀이의 날",
    "englishName": "Play Ball Day",
    "flag": "⚽",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "축구공, 농구공, 테니스공! 밖으로 나가 신나게 공놀이를 즐기는 날입니다.",
    "story": "공놀이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "We Are the Champions",
        "artist": "Queen",
        "genre": "Pop / Curation",
        "youtubeId": "04854XqcfCY",
        "reason": "신나는 경기장에서 울리는 승리의 노래"
      }
    ]
  },
  {
    "id": "h-0802",
    "month": 8,
    "day": 2,
    "name": "아이스크림 샌드위치의 날",
    "englishName": "Ice Cream Sandwich Day",
    "flag": "🥪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "쿠키 사이에 차가운 아이스크림을 듬뿍 넣은 디저트를 먹는 날입니다.",
    "story": "아이스크림 샌드위치의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ice Cream",
        "artist": "BLACKPINK",
        "genre": "Pop / Curation",
        "youtubeId": "vRXZj0DzXIA",
        "reason": "달콤하고 시원한 아이스크림 팝"
      }
    ]
  },
  {
    "id": "h-0803",
    "month": 8,
    "day": 3,
    "name": "수박의 날",
    "englishName": "Watermelon Day",
    "flag": "🍉",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아삭하고 시원한 붉은 수박 화채를 만들어 먹는 여름 과일 축제입니다.",
    "story": "수박의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Watermelon Sugar",
        "artist": "Harry Styles",
        "genre": "Pop / Curation",
        "youtubeId": "E07s5ZYygMg",
        "reason": "여름의 청량함을 담은 팝"
      }
    ]
  },
  {
    "id": "h-0804",
    "month": 8,
    "day": 4,
    "name": "초코칩 쿠키의 날",
    "englishName": "Chocolate Chip Cookie Day",
    "flag": "🍪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "오븐에서 갓 구운 바삭하고 달콤한 초코칩 쿠키를 우유와 먹는 날입니다.",
    "story": "초코칩 쿠키의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cookie",
        "artist": "NewJeans",
        "genre": "Pop / Curation",
        "youtubeId": "VOmIplFAGeg",
        "reason": "세련된 쿠키 사운드"
      }
    ]
  },
  {
    "id": "h-0805",
    "month": 8,
    "day": 5,
    "name": "개처럼 일하기의 날",
    "englishName": "Work Like a Dog Day",
    "flag": "🐕‍🦺",
    "isQuirky": true,
    "category": "quirky",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "목표를 향해 성실하고 끈기 있게 집중하여 일을 끝마치는 날입니다.",
    "story": "개처럼 일하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "A Hard Day's Night",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "Yjyj8qnqkYI",
        "reason": "열심히 일한 뒤의 성취감"
      }
    ]
  },
  {
    "id": "h-0806",
    "month": 8,
    "day": 6,
    "name": "천국으로 가는 풍선의 날",
    "englishName": "Balloons to Heaven Day",
    "flag": "🎈",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "소중한 추억과 그리운 마음을 풍선에 담아 하늘로 띄워 보내는 날입니다.",
    "story": "천국으로 가는 풍선의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "99 Luftballons",
        "artist": "Nena",
        "genre": "Pop / Curation",
        "youtubeId": "7aLiT3wXko0",
        "reason": "하늘을 수놓는 풍선들"
      }
    ]
  },
  {
    "id": "h-0807",
    "month": 8,
    "day": 7,
    "name": "등대의 날",
    "englishName": "Lighthouse Day",
    "flag": "🗼",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "어두운 바다를 밝히며 뱃길을 안내하는 묵묵한 등대의 날입니다.",
    "story": "등대의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Lighthouse Song",
        "artist": "Nickel Creek",
        "genre": "Pop / Curation",
        "youtubeId": "2FflxUf_r7g",
        "reason": "어둠 속을 비추는 따뜻한 불빛"
      }
    ]
  },
  {
    "id": "h-0808",
    "month": 8,
    "day": 8,
    "name": "고양이의 날",
    "englishName": "Cat Day",
    "flag": "🐱",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "사랑스러운 냥이들의 행복을 응원하는 전 세계 집사들의 축제입니다.",
    "story": "고양이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "고양이",
        "artist": "선우정아 ft. IU",
        "genre": "Pop / Curation",
        "youtubeId": "w-yS9g-yT2k",
        "reason": "고양이의 매혹적인 밀당"
      }
    ]
  },
  {
    "id": "h-0809",
    "month": 8,
    "day": 9,
    "name": "책 애호가의 날",
    "englishName": "Book Lovers Day",
    "flag": "📚",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "좋아하는 책 한 권과 따뜻한 차를 마시며 독서에 빠져드는 날입니다.",
    "story": "책 애호가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Paperback Writer",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "yYvkICbTZIQ",
        "reason": "책을 쓰는 작가들의 노래"
      }
    ]
  },
  {
    "id": "h-0810",
    "month": 8,
    "day": 10,
    "name": "세계 사자의 날",
    "englishName": "World Lion Day",
    "flag": "🦁",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "초원의 백수의 제왕 사자의 웅장함과 야생동물 보호를 알리는 날입니다.",
    "story": "세계 사자의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Circle of Life",
        "artist": "Elton John",
        "genre": "Pop / Curation",
        "youtubeId": "GibiNy4d4gc",
        "reason": "대자연의 장엄한 생명"
      }
    ]
  },
  {
    "id": "h-0811",
    "month": 8,
    "day": 11,
    "name": "모래놀이하기의 날",
    "englishName": "Play in the Sand Day",
    "flag": "🏖️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "해변에서 모래성을 쌓고 두꺼비집을 지으며 동심으로 돌아가는 날입니다.",
    "story": "모래놀이하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kokomo",
        "artist": "The Beach Boys",
        "genre": "Pop / Curation",
        "youtubeId": "fJWmbLS2_pc",
        "reason": "백사장에서 듣는 서프 팝"
      }
    ]
  },
  {
    "id": "h-0812",
    "month": 8,
    "day": 12,
    "name": "바이닐의 날",
    "englishName": "Vinyl Record Day",
    "flag": "📻",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "LP 바이닐 레코드판의 아날로그 따뜻한 소리를 감상하는 날입니다.",
    "story": "바이닐의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Vinyl",
        "artist": "King Princess",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "아날로그 LP 감성"
      }
    ]
  },
  {
    "id": "h-0813",
    "month": 8,
    "day": 13,
    "name": "국제 왼손잡이의 날",
    "englishName": "Left-Handers Day",
    "flag": "✋",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "전 세계 특별한 왼손잡이들의 창의성과 개성을 축하하는 날입니다.",
    "story": "국제 왼손잡이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Left Hand Free",
        "artist": "alt-J",
        "genre": "Pop / Curation",
        "youtubeId": "Nzx2_jE6oB4",
        "reason": "왼손잡이의 자유로운 바이브"
      }
    ]
  },
  {
    "id": "h-0814",
    "month": 8,
    "day": 14,
    "name": "세계 도마뱀의 날",
    "englishName": "World Lizard Day",
    "flag": "🦎",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "카멜레온, 게코 등 귀엽고 신비로운 도마뱀을 관찰하는 날입니다.",
    "story": "세계 도마뱀의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Karma Chameleon",
        "artist": "Culture Club",
        "genre": "Pop / Curation",
        "youtubeId": "JmcA9LIIXWw",
        "reason": "알록달록 카멜레온의 노래"
      }
    ]
  },
  {
    "id": "h-0815",
    "month": 8,
    "day": 15,
    "name": "레몬 머랭파이의 날",
    "englishName": "Lemon Meringue Pie Day",
    "flag": "🍋",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "상큼한 레몬 커스터드와 머랭이 어우러진 파이를 맛보는 날입니다.",
    "story": "레몬 머랭파이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lemon Tree",
        "artist": "Fool's Garden",
        "genre": "Pop / Curation",
        "youtubeId": "wCQfkEkePx8",
        "reason": "상큼한 레몬 나무 아래서"
      }
    ]
  },
  {
    "id": "h-0816",
    "month": 8,
    "day": 16,
    "name": "롤러코스터의 날",
    "englishName": "Roller Coaster Day",
    "flag": "🎢",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "짜릿한 비명과 함께 트랙을 질주하는 롤러코스터의 스릴의 날입니다.",
    "story": "롤러코스터의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rollercoaster",
        "artist": "Bleachers",
        "genre": "Pop / Curation",
        "youtubeId": "tgIXcEr_vP8",
        "reason": "질주하는 롤러코스터 비트"
      }
    ]
  },
  {
    "id": "h-0817",
    "month": 8,
    "day": 17,
    "name": "검은고양이 감사의 날",
    "englishName": "Black Cat Appreciation Day",
    "flag": "🐈‍⬛",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80",
    "description": "윤기 나는 검은 털과 보석 같은 눈동자의 검은고양이를 사랑하는 날입니다.",
    "story": "검은고양이 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Black Cat",
        "artist": "Janet Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "2mZ4m7X_H8A",
        "reason": "도도한 검은 냥이의 매력"
      }
    ]
  },
  {
    "id": "h-0818",
    "month": 8,
    "day": 18,
    "name": "절대 포기하지 않기의 날",
    "englishName": "Never Give Up Day",
    "flag": "💪",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "꿈 앞에서 좌절하지 않고 한 번 더 용기를 내어 도전하는 날입니다.",
    "story": "절대 포기하지 않기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Don't Stop Believin'",
        "artist": "Journey",
        "genre": "Pop / Curation",
        "youtubeId": "1k8craCGpgs",
        "reason": "꿈을 향한 멈추지 않는 믿음"
      }
    ]
  },
  {
    "id": "h-0819",
    "month": 8,
    "day": 19,
    "name": "감자의 날",
    "englishName": "Potato Day",
    "flag": "🥔",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "바삭한 감자튀김과 부드러운 매시드 포테이토를 즐기는 날입니다.",
    "story": "감자의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Potato Song",
        "artist": "Acoustic",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "포근하고 소박한 감자의 위로"
      }
    ]
  },
  {
    "id": "h-0820",
    "month": 8,
    "day": 20,
    "name": "국제 하와이안 피자의 날",
    "englishName": "Hawaiian Pizza Day",
    "flag": "🍍",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
    "description": "피자 위에 구운 파인애플을 올려먹는 단짠의 정석 하와이안 피자 데이입니다.",
    "story": "국제 하와이안 피자의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Pineapple Slice",
        "artist": "BAEKHYUN",
        "genre": "Pop / Curation",
        "youtubeId": "5dYmB2A7fKs",
        "reason": "달콤상큼한 파인애플 슬라이스"
      }
    ]
  },
  {
    "id": "h-0821",
    "month": 8,
    "day": 21,
    "name": "시인의 날",
    "englishName": "Poet's Day",
    "flag": "📜",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "마음을 울리는 시 한 구절을 낭독하고 감성을 적어보는 날입니다.",
    "story": "시인의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Vincent",
        "artist": "Don McLean",
        "genre": "Pop / Curation",
        "youtubeId": "oxHnRfhDMrk",
        "reason": "한 편의 시 같은 선율"
      }
    ]
  },
  {
    "id": "h-0822",
    "month": 8,
    "day": 22,
    "name": "천사되기의 날",
    "englishName": "Be an Angel Day",
    "flag": "😇",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "대가 없이 작은 친절을 베풀어 하루 동안 비밀 천사가 되어주는 날입니다.",
    "story": "천사되기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Angel",
        "artist": "Sarah McLachlan",
        "genre": "Pop / Curation",
        "youtubeId": "2eGWW8M_n6Y",
        "reason": "영혼을 감싸는 천사의 노래"
      }
    ]
  },
  {
    "id": "h-0823",
    "month": 8,
    "day": 23,
    "name": "바람타고 날아오르기의 날",
    "englishName": "Ride the Wind Day",
    "flag": "🪁",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "연을 날리며 시원한 여름 바람에 몸과 마음을 맡기는 날입니다.",
    "story": "바람타고 날아오르기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wind of Change",
        "artist": "Scorpions",
        "genre": "Pop / Curation",
        "youtubeId": "n4RjJKxsmt8",
        "reason": "자유의 바람을 타고"
      }
    ]
  },
  {
    "id": "h-0824",
    "month": 8,
    "day": 24,
    "name": "칼의 날",
    "englishName": "Knife Day",
    "flag": "🗡️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "주방 식도부터 다목적 도구까지 장인정신을 기리는 날입니다.",
    "story": "칼의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sharp Dressed Man",
        "artist": "ZZ Top",
        "genre": "Pop / Curation",
        "youtubeId": "7wRHBLwpASw",
        "reason": "엣지 있는 록 사운드"
      }
    ]
  },
  {
    "id": "h-0825",
    "month": 8,
    "day": 25,
    "name": "위스키 사워의 날",
    "englishName": "Whiskey Sour Day",
    "flag": "🥃",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "위스키에 레몬즙과 시럽을 섞은 클래식 칵테일을 즐기는 날입니다.",
    "story": "위스키 사워의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Tennessee Whiskey",
        "artist": "Chris Stapleton",
        "genre": "Pop / Curation",
        "youtubeId": "4zAThXFOy2c",
        "reason": "위스키처럼 그윽한 보컬"
      }
    ]
  },
  {
    "id": "h-0826",
    "month": 8,
    "day": 26,
    "name": "국제 강아지의 날",
    "englishName": "National Dog Day",
    "flag": "🐶",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "언제나 꼬리를 흔들어주는 반려견에게 감사하는 날입니다.",
    "story": "국제 강아지의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Are My Sunshine",
        "artist": "Johnny Cash",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "햇살 같은 반려견"
      }
    ]
  },
  {
    "id": "h-0827",
    "month": 8,
    "day": 27,
    "name": "바나나 애호가의 날",
    "englishName": "Banana Lovers Day",
    "flag": "🍌",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "노랗고 달콤한 바나나로 에너지를 충전하는 날입니다.",
    "story": "바나나 애호가의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Banana Pancakes",
        "artist": "Jack Johnson",
        "genre": "Pop / Curation",
        "youtubeId": "OkyrIRyrRdY",
        "reason": "바나나 팬케이크 굽는 아침"
      }
    ]
  },
  {
    "id": "h-0828",
    "month": 8,
    "day": 28,
    "name": "나비 넥타이의 날",
    "englishName": "Bow Tie Day",
    "flag": "🎀",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "클래식한 보타이를 매고 위트 있는 멋을 내는 날입니다.",
    "story": "나비 넥타이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Suit & Tie",
        "artist": "Justin Timberlake",
        "genre": "Pop / Curation",
        "youtubeId": "IsPB5CPCMrg",
        "reason": "근사한 신사의 바이브"
      }
    ]
  },
  {
    "id": "h-0829",
    "month": 8,
    "day": 29,
    "name": "허브 많이 소금 적게의 날",
    "englishName": "More Herbs Less Salt Day",
    "flag": "🌿",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "로즈마리, 바질 등 신선한 허브로 건강한 요리를 만드는 날입니다.",
    "story": "허브 많이 소금 적게의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Scarborough Fair",
        "artist": "Simon & Garfunkel",
        "genre": "Pop / Curation",
        "youtubeId": "-Jj4s9I-53g",
        "reason": "허브 향 가득한 포크송"
      }
    ]
  },
  {
    "id": "h-0830",
    "month": 8,
    "day": 30,
    "name": "해변의 날",
    "englishName": "Beach Day",
    "flag": "🏖️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    "description": "푸른 파도와 모래사장을 즐기는 해변의 날입니다.",
    "story": "해변의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Surfin' U.S.A.",
        "artist": "The Beach Boys",
        "genre": "Pop / Curation",
        "youtubeId": "2s4slliAtQU",
        "reason": "파도를 가르는 여름 사운드"
      }
    ]
  },
  {
    "id": "h-0831",
    "month": 8,
    "day": 31,
    "name": "세계 정지표지판의 날",
    "englishName": "Stop Sign Day",
    "flag": "🛑",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "빨간 STOP 표지판처럼 일상을 잠시 멈추고 주위를 둘러보는 날입니다.",
    "story": "세계 정지표지판의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Stop! In the Name of Love",
        "artist": "The Supremes",
        "genre": "Pop / Curation",
        "youtubeId": "iDPmYZMpzHQ",
        "reason": "잠시 멈추고 생각하는 시간"
      }
    ]
  },
  {
    "id": "h-0901",
    "month": 9,
    "day": 1,
    "name": "핑크 캐딜락의 날",
    "englishName": "Pink Cadillac Day",
    "flag": "🚗",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "화려한 핑크 캐딜락을 타고 레트로 드라이브를 떠나는 날입니다.",
    "story": "핑크 캐딜락의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Pink Cadillac",
        "artist": "Bruce Springsteen",
        "genre": "Pop / Curation",
        "youtubeId": "z8v9Sj_l5rM",
        "reason": "핑크 캐딜락 록"
      }
    ]
  },
  {
    "id": "h-0902",
    "month": 9,
    "day": 2,
    "name": "세계 코코넛의 날",
    "englishName": "World Coconut Day",
    "flag": "🥥",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "시원한 코코넛 워터로 열대 휴양지 분위기를 내는 날입니다.",
    "story": "세계 코코넛의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Coconut",
        "artist": "Harry Nilsson",
        "genre": "Pop / Curation",
        "youtubeId": "5LxC3M86TWo",
        "reason": "코코넛 라임 팝"
      }
    ]
  },
  {
    "id": "h-0903",
    "month": 9,
    "day": 3,
    "name": "마천루의 날",
    "englishName": "Skyscraper Day",
    "flag": "🏙️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "하늘 높이 솟은 빌딩 전망대에서 도심 야경을 감상하는 날입니다.",
    "story": "마천루의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Empire State of Mind",
        "artist": "JAY-Z",
        "genre": "Pop / Curation",
        "youtubeId": "vk6014HuxcE",
        "reason": "마천루 숲 뉴욕 찬가"
      }
    ]
  },
  {
    "id": "h-0904",
    "month": 9,
    "day": 4,
    "name": "디저트 더 먹기의 날",
    "englishName": "Eat an Extra Dessert Day",
    "flag": "🍰",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "케이크와 마카롱 등 디저트를 한 접시 더 먹는 날입니다.",
    "story": "디저트 더 먹기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "09R8_2nJtjg",
        "reason": "달콤한 디저트 같은 팝"
      }
    ]
  },
  {
    "id": "h-0905",
    "month": 9,
    "day": 5,
    "name": "지각하기의 날",
    "englishName": "Be Late for Something Day",
    "flag": "⏰",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "조급함을 내려놓고 오늘만큼은 여유를 부려보는 날입니다.",
    "story": "지각하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Slow Down",
        "artist": "Mac Ayres",
        "genre": "Pop / Curation",
        "youtubeId": "p2wK8fG9s-g",
        "reason": "천천히 가도 괜찮아"
      }
    ]
  },
  {
    "id": "h-0906",
    "month": 9,
    "day": 6,
    "name": "커피 아이스크림의 날",
    "englishName": "Coffee Ice Cream Day",
    "flag": "☕🍦",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80",
    "description": "쌉싸름한 에스프레소와 아이스크림의 조화를 맛보는 날입니다.",
    "story": "커피 아이스크림의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "아메리카노",
        "artist": "10cm",
        "genre": "Pop / Curation",
        "youtubeId": "OmjyjiLp0Gg",
        "reason": "달콤쌉싸름한 커피 감성"
      }
    ]
  },
  {
    "id": "h-0907",
    "month": 9,
    "day": 7,
    "name": "푸른하늘의 날",
    "englishName": "Clean Air Day",
    "flag": "🌤️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "미세먼지 없는 맑고 푸른 하늘을 지키는 공식 기념일입니다.",
    "story": "푸른하늘의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blue Sky",
        "artist": "The Allman Brothers",
        "genre": "Pop / Curation",
        "youtubeId": "wwyXQn9g40I",
        "reason": "맑은 가을 하늘 사운드"
      }
    ]
  },
  {
    "id": "h-0908",
    "month": 9,
    "day": 8,
    "name": "개 산책하는 사람 감사의 날",
    "englishName": "Dog Walker Appreciation Day",
    "flag": "🦮",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "반려견과 신나게 산책해 주는 고마운 분들의 날입니다.",
    "story": "개 산책하는 사람 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Walking the Dog",
        "artist": "fun.",
        "genre": "Pop / Curation",
        "youtubeId": "3U7E7k7fO_M",
        "reason": "신나는 발걸음의 산책길"
      }
    ]
  },
  {
    "id": "h-0909",
    "month": 9,
    "day": 9,
    "name": "해가 서쪽에서 뜬다면의 날",
    "englishName": "Opposite Day Surprise",
    "flag": "🌅",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "기적 같은 일이 일어날 것만 같은 유쾌한 날입니다.",
    "story": "해가 서쪽에서 뜬다면의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "A Sky Full of Stars",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "VPRjCeoBqrI",
        "reason": "기적처럼 쏟아지는 별빛"
      }
    ]
  },
  {
    "id": "h-0910",
    "month": 9,
    "day": 10,
    "name": "나쁜 조명 반대의 날",
    "englishName": "Blame Bad Lighting Day",
    "flag": "💡",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "눈이 편안한 따뜻한 주황빛 무드등을 켜는 날입니다.",
    "story": "나쁜 조명 반대의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blinding Lights",
        "artist": "The Weeknd",
        "genre": "Pop / Curation",
        "youtubeId": "4NRXx6U8ABQ",
        "reason": "화려한 불빛 속 그루브"
      }
    ]
  },
  {
    "id": "h-0911",
    "month": 9,
    "day": 11,
    "name": "무소식이 희소식의 날",
    "englishName": "No News is Good News Day",
    "flag": "🕊️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "복잡한 알림을 끄고 평온한 침묵 속에서 쉬는 날입니다.",
    "story": "무소식이 희소식의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sound of Silence",
        "artist": "Simon & Garfunkel",
        "genre": "Pop / Curation",
        "youtubeId": "NAEppFUWLfc",
        "reason": "침묵 속에서 찾는 평화"
      }
    ]
  },
  {
    "id": "h-0912",
    "month": 9,
    "day": 12,
    "name": "비디오 게임의 날",
    "englishName": "Video Games Day",
    "flag": "🎮",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "패드를 잡고 퀘스트를 깨는 게이머들의 축제입니다.",
    "story": "비디오 게임의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Super Mario Bros Theme",
        "artist": "Koji Kondo",
        "genre": "Pop / Curation",
        "youtubeId": "NTa6Xbzfq1U",
        "reason": "게임계의 영원한 테마"
      }
    ]
  },
  {
    "id": "h-0913",
    "month": 9,
    "day": 13,
    "name": "초자연의 날",
    "englishName": "Supernatural Day",
    "flag": "🔮",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "외계인, 미스터리 등 신비로운 이야기를 나누는 날입니다.",
    "story": "초자연의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Superstition",
        "artist": "Stevie Wonder",
        "genre": "Pop / Curation",
        "youtubeId": "0CFuCYNx-1g",
        "reason": "쫄깃한 펑크 그루브"
      }
    ]
  },
  {
    "id": "h-0914",
    "month": 9,
    "day": 14,
    "name": "크림필드 도넛의 날",
    "englishName": "Cream Filled Donut Day",
    "flag": "🍩",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "커스터드 크림이 가득 찬 폭신한 도넛을 먹는 날입니다.",
    "story": "크림필드 도넛의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sweet Tooth",
        "artist": "Cavetown",
        "genre": "Pop / Curation",
        "youtubeId": "qA19LdYy0pE",
        "reason": "도넛처럼 달콤한 인디"
      }
    ]
  },
  {
    "id": "h-0915",
    "month": 9,
    "day": 15,
    "name": "모자 만들기의 날",
    "englishName": "Make a Hat Day",
    "flag": "🎩",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "기상천외한 나만의 모자를 만들고 써보는 날입니다.",
    "story": "모자 만들기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "You Can Leave Your Hat On",
        "artist": "Joe Cocker",
        "genre": "Pop / Curation",
        "youtubeId": "jOjg_V5mEkg",
        "reason": "소울풀 록 사운드"
      }
    ]
  },
  {
    "id": "h-0916",
    "month": 9,
    "day": 16,
    "name": "국제 오존 보존의 날",
    "englishName": "Ozone Layer Preservation Day",
    "flag": "🌍",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "지구의 방패막 오존층을 지키는 UN의 날입니다.",
    "story": "국제 오존 보존의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Earth Song",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "XAi3VTSdTxU",
        "reason": "지구를 위한 대작"
      }
    ]
  },
  {
    "id": "h-0917",
    "month": 9,
    "day": 17,
    "name": "반려 새의 날",
    "englishName": "Pet Bird Day",
    "flag": "🦜",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "맑은 노랫소리를 지닌 반려 새를 축하하는 날입니다.",
    "story": "반려 새의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Blackbird",
        "artist": "The Beatles",
        "genre": "Pop / Curation",
        "youtubeId": "Man4Xw8Xypo",
        "reason": "새들의 맑은 지저귐"
      }
    ]
  },
  {
    "id": "h-0918",
    "month": 9,
    "day": 18,
    "name": "치즈버거의 날",
    "englishName": "Cheeseburger Day",
    "flag": "🍔",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "노란 체다 치즈를 녹인 육즙 가득 버거를 먹는 날입니다.",
    "story": "치즈버거의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cheeseburger in Paradise",
        "artist": "Jimmy Buffett",
        "genre": "Pop / Curation",
        "youtubeId": "G1k_d6mO7oU",
        "reason": "치즈버거 파라다이스"
      }
    ]
  },
  {
    "id": "h-0919",
    "month": 9,
    "day": 19,
    "name": "국제 해적처럼 말하기 날",
    "englishName": "Talk Like a Pirate Day",
    "flag": "🏴‍☠️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"아호이!\" 해적 말투로 대화하는 엉뚱한 날입니다.",
    "story": "국제 해적처럼 말하기 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "He's a Pirate",
        "artist": "Hans Zimmer",
        "genre": "Pop / Curation",
        "youtubeId": "27mB8verLK8",
        "reason": "캐리비안 해적의 모험"
      }
    ]
  },
  {
    "id": "h-0920",
    "month": 9,
    "day": 20,
    "name": "페퍼로니 피자의 날",
    "englishName": "Pepperoni Pizza Day",
    "flag": "🍕",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
    "description": "매콤짭조름한 페퍼로니 피자를 즐기는 날입니다.",
    "story": "페퍼로니 피자의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Pizza Girl",
        "artist": "Jonas Brothers",
        "genre": "Pop / Curation",
        "youtubeId": "jLd7p3n9Wks",
        "reason": "신나는 피자 파티"
      }
    ]
  },
  {
    "id": "h-0921",
    "month": 9,
    "day": 21,
    "name": "세계 감사의 날",
    "englishName": "World Gratitude Day",
    "flag": "🙏",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "소중한 사람들에게 진심 어린 감사를 전하는 날입니다.",
    "story": "세계 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Thank U, Next",
        "artist": "Ariana Grande",
        "genre": "Pop / Curation",
        "youtubeId": "gl1aHhXnN1k",
        "reason": "모든 것에 감사하며"
      }
    ]
  },
  {
    "id": "h-0922",
    "month": 9,
    "day": 22,
    "name": "다이어리에게의 날",
    "englishName": "Dear Diary Day",
    "flag": "📔",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "일기장에 솔직한 생각과 감정을 기록하는 날입니다.",
    "story": "다이어리에게의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Dear Diary",
        "artist": "Britney Spears",
        "genre": "Pop / Curation",
        "youtubeId": "7Yw0W0XmQzE",
        "reason": "일기장에 적는 속마음"
      }
    ]
  },
  {
    "id": "h-0923",
    "month": 9,
    "day": 23,
    "name": "정치 속의 개의 날",
    "englishName": "Dogs in Politics Day",
    "flag": "🐶🏛️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "역대 대통령들과 함께했던 퍼스트 독의 날입니다.",
    "story": "정치 속의 개의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Hound Dog",
        "artist": "Elvis Presley",
        "genre": "Pop / Curation",
        "youtubeId": "lzQ8GDBA8Is",
        "reason": "전설의 하운드 독"
      }
    ]
  },
  {
    "id": "h-0924",
    "month": 9,
    "day": 24,
    "name": "행복의 파랑새의 날",
    "englishName": "Bluebird of Happiness Day",
    "flag": "🐦",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "내 곁에 있는 소소한 행복을 발견하는 날입니다.",
    "story": "행복의 파랑새의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Over the Rainbow",
        "artist": "Israel Kamakawiwo'ole",
        "genre": "Pop / Curation",
        "youtubeId": "V1bFr2KGbqI",
        "reason": "무지개 너머 파랑새"
      }
    ]
  },
  {
    "id": "h-0925",
    "month": 9,
    "day": 25,
    "name": "세계 꿈의 날",
    "englishName": "World Dream Day",
    "flag": "✨",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "가슴 깊이 간직한 꿈을 다시 펼쳐보는 날입니다.",
    "story": "세계 꿈의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "A Dream Is a Wish",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "1i8XVQ2pswg",
        "reason": "꿈을 믿는 이들을 위한 노래"
      }
    ]
  },
  {
    "id": "h-0926",
    "month": 9,
    "day": 26,
    "name": "만두의 날",
    "englishName": "National Dumpling Day",
    "flag": "🥟",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "육즙 가득한 만두와 딤섬을 즐기는 날입니다.",
    "story": "만두의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kung Fu Fighting",
        "artist": "CeeLo Green",
        "genre": "Pop / Curation",
        "youtubeId": "bmfudW7rbG0",
        "reason": "만두 파티 쿵푸 비트"
      }
    ]
  },
  {
    "id": "h-0927",
    "month": 9,
    "day": 27,
    "name": "초코 우유의 날",
    "englishName": "Chocolate Milk Day",
    "flag": "🍫🥛",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "달콤하고 진한 초코 우유를 마시는 날입니다.",
    "story": "초코 우유의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Chocolate",
        "artist": "The 1975",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "달콤한 초콜릿 비트"
      }
    ]
  },
  {
    "id": "h-0928",
    "month": 9,
    "day": 28,
    "name": "바보같은 질문하기의 날",
    "englishName": "Ask a Stupid Question Day",
    "flag": "❓",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "엉뚱하고 사소한 호기심을 마음껏 질문하는 날입니다.",
    "story": "바보같은 질문하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Why?",
        "artist": "Norah Jones",
        "genre": "Pop / Curation",
        "youtubeId": "u37RF5xKNq8",
        "reason": "호기심 가득한 질문"
      }
    ]
  },
  {
    "id": "h-0929",
    "month": 9,
    "day": 29,
    "name": "무성 영화의 날",
    "englishName": "Silent Movie Day",
    "flag": "🎬",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
    "description": "찰리 채플린의 흑백 무성영화를 감상하는 날입니다.",
    "story": "무성 영화의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Smile",
        "artist": "Nat King Cole",
        "genre": "Pop / Curation",
        "youtubeId": "JErVP6xLZwg",
        "reason": "찰리 채플린의 명곡"
      }
    ]
  },
  {
    "id": "h-0930",
    "month": 9,
    "day": 30,
    "name": "엑스트라버진 올리브유의 날",
    "englishName": "Extra Virgin Olive Oil Day",
    "flag": "🫒",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신선한 올리브 오일로 지중해 미식을 즐기는 날입니다.",
    "story": "엑스트라버진 올리브유의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Mambo Italiano",
        "artist": "Dean Martin",
        "genre": "Pop / Curation",
        "youtubeId": "4m1xGj5tUGE",
        "reason": "지중해 요리의 리듬"
      }
    ]
  },
  {
    "id": "h-1001",
    "month": 10,
    "day": 1,
    "name": "검은 강아지의 날",
    "englishName": "Black Dog Day",
    "flag": "🐕‍⬛",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "멋진 흑견들의 입양을 장려하고 사랑을 전하는 날입니다.",
    "story": "검은 강아지의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Black Dog",
        "artist": "Led Zeppelin",
        "genre": "Pop / Curation",
        "youtubeId": "yBuub4Xe1mw",
        "reason": "강렬한 록 사운드의 헌사"
      }
    ]
  },
  {
    "id": "h-1002",
    "month": 10,
    "day": 2,
    "name": "세계 농장 동물의 날",
    "englishName": "World Farm Animals Day",
    "flag": "🐮",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "소, 돼지, 닭 등 농장 동물들의 복지와 생명 존중의 날입니다.",
    "story": "세계 농장 동물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Old MacDonald",
        "artist": "Traditional",
        "genre": "Pop / Curation",
        "youtubeId": "k1-3zZ2sE8g",
        "reason": "정겨운 농장 동물 하모니"
      }
    ]
  },
  {
    "id": "h-1003",
    "month": 10,
    "day": 3,
    "name": "세계 스마일의 날",
    "englishName": "World Smile Day",
    "flag": "😊",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "환한 웃음을 나누며 하루를 밝히는 날입니다.",
    "story": "세계 스마일의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy",
        "artist": "Pharrell Williams",
        "genre": "Pop / Curation",
        "youtubeId": "ZbZSe6N_BXs",
        "reason": "미소가 절로 번지는 해피송"
      }
    ]
  },
  {
    "id": "h-1004",
    "month": 10,
    "day": 4,
    "name": "세계 동물의 날",
    "englishName": "World Animal Day",
    "flag": "🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "지구상 모든 생명체들의 권리와 공존을 위한 날입니다.",
    "story": "세계 동물의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "What a Wonderful World",
        "artist": "Louis Armstrong",
        "genre": "Pop / Curation",
        "youtubeId": "A3yCcXgbKrE",
        "reason": "아름다운 세상의 생명들"
      }
    ]
  },
  {
    "id": "h-1005",
    "month": 10,
    "day": 5,
    "name": "좋은 일 하기의 날",
    "englishName": "Do Something Nice Day",
    "flag": "💖",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "칭찬 한마디와 작은 선행으로 세상을 따뜻하게 만드는 날입니다.",
    "story": "좋은 일 하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Heal the World",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "BWf-eARnf6U",
        "reason": "더 따뜻한 세상을 위한 선행"
      }
    ]
  },
  {
    "id": "h-1006",
    "month": 10,
    "day": 6,
    "name": "면의 날",
    "englishName": "National Noodle Day",
    "flag": "🍜",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "라멘, 우동, 칼국수 등 호로록 면치기를 즐기는 날입니다.",
    "story": "면의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ramen Song",
        "artist": "K-Indie",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "호로록 면치기 소리"
      }
    ]
  },
  {
    "id": "h-1007",
    "month": 10,
    "day": 7,
    "name": "욕조의 날",
    "englishName": "Bathtub Day",
    "flag": "🛁",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "따뜻한 물속에 몸을 담가 피로를 녹이는 날입니다.",
    "story": "욕조의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Soap",
        "artist": "Melanie Martinez",
        "genre": "Pop / Curation",
        "youtubeId": "eFU_3n4QD4A",
        "reason": "욕조 거품 같은 팝"
      }
    ]
  },
  {
    "id": "h-1008",
    "month": 10,
    "day": 8,
    "name": "신문 배달부의 날",
    "englishName": "Newspaper Carrier Day",
    "flag": "📰",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새벽 공기를 가르며 소식을 전해주던 분들에게 감사하는 날입니다.",
    "story": "신문 배달부의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Carrying the Banner",
        "artist": "Disney Newsies",
        "genre": "Pop / Curation",
        "youtubeId": "47E2tfK5QAg",
        "reason": "새벽을 여는 소년들의 합창"
      }
    ]
  },
  {
    "id": "h-1009",
    "month": 10,
    "day": 9,
    "name": "세계 우편의 날",
    "englishName": "World Post Day",
    "flag": "📮",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "손편지에 마음을 꾹꾹 담아 부치던 정을 기리는 날입니다.",
    "story": "세계 우편의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Please Mr. Postman",
        "artist": "The Carpenters",
        "genre": "Pop / Curation",
        "youtubeId": "ahq4682p19E",
        "reason": "우체부 아저씨를 기다리며"
      }
    ]
  },
  {
    "id": "h-1010",
    "month": 10,
    "day": 10,
    "name": "드러머 안아주기의 날",
    "englishName": "Hug a Drummer Day",
    "flag": "🥁",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "밴드의 심장 드러머를 꼭 안아주는 날입니다.",
    "story": "드러머 안아주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Caravan (Whiplash OST)",
        "artist": "Whiplash",
        "genre": "Pop / Curation",
        "youtubeId": "ZZY-Ytrw2co",
        "reason": "폭발적인 드럼의 전율"
      }
    ]
  },
  {
    "id": "h-1011",
    "month": 10,
    "day": 11,
    "name": "파티의 주인공은 나야의 날",
    "englishName": "It's My Party Day",
    "flag": "🪩",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "내가 오늘 밤의 주인공이 되어 즐기는 날입니다.",
    "story": "파티의 주인공은 나야의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "It's My Party",
        "artist": "Lesley Gore",
        "genre": "Pop / Curation",
        "youtubeId": "mIsnIt1p978",
        "reason": "내가 주인공인 파티"
      }
    ]
  },
  {
    "id": "h-1012",
    "month": 10,
    "day": 12,
    "name": "저축의 날",
    "englishName": "Savings Day",
    "flag": "🐷💰",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "돼지저금통에 동전을 넣으며 뿌듯함을 채우는 날입니다.",
    "story": "저축의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Money Money Money",
        "artist": "ABBA",
        "genre": "Pop / Curation",
        "youtubeId": "ETxmCCsMoD0",
        "reason": "알뜰한 저축의 꿈"
      }
    ]
  },
  {
    "id": "h-1013",
    "month": 10,
    "day": 13,
    "name": "M&M 초콜릿의 날",
    "englishName": "M&M Day",
    "flag": "🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "알록달록 코팅 초콜릿 M&M을 즐기는 날입니다.",
    "story": "M&M 초콜릿의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Candy Shop",
        "artist": "Madonna",
        "genre": "Pop / Curation",
        "youtubeId": "2Vv-BfVoq4g",
        "reason": "달콤한 캔디 사운드"
      }
    ]
  },
  {
    "id": "h-1014",
    "month": 10,
    "day": 14,
    "name": "사랑해의 날",
    "englishName": "I Love You Day",
    "flag": "💌",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"사랑해\"라는 진심을 소중한 사람에게 들려주는 날입니다.",
    "story": "사랑해의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I Just Called to Say I Love You",
        "artist": "Stevie Wonder",
        "genre": "Pop / Curation",
        "youtubeId": "1bGOgY1CmiU",
        "reason": "사랑한다고 말하고 싶어서"
      }
    ]
  },
  {
    "id": "h-1015",
    "month": 10,
    "day": 15,
    "name": "한국 스포츠의 날",
    "englishName": "Korea Sports Day",
    "flag": "🏃",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "땀 흘리며 운동하고 건강을 챙기는 날입니다.",
    "story": "한국 스포츠의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "손에 손잡고",
        "artist": "코리아나",
        "genre": "Pop / Curation",
        "youtubeId": "n1S37W4Y3o0",
        "reason": "88 올림픽의 벅찬 감동"
      }
    ]
  },
  {
    "id": "h-1016",
    "month": 10,
    "day": 16,
    "name": "세계 음식의 날",
    "englishName": "World Food Day",
    "flag": "🍲",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "식량의 소중함을 되새기는 UN의 날입니다.",
    "story": "세계 음식의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Food Glorious Food",
        "artist": "Oliver OST",
        "genre": "Pop / Curation",
        "youtubeId": "m8kP9n3X-iI",
        "reason": "맛있는 음식의 향연"
      }
    ]
  },
  {
    "id": "h-1017",
    "month": 10,
    "day": 17,
    "name": "전애인 용서하기의 날",
    "englishName": "Forgive Your Ex Day",
    "flag": "🕊️💔",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "과거의 아픔을 털어버리고 쿨하게 용서하는 날입니다.",
    "story": "전애인 용서하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Thank U, Next",
        "artist": "Ariana Grande",
        "genre": "Pop / Curation",
        "youtubeId": "gl1aHhXnN1k",
        "reason": "지나간 인연을 쿨하게 배웅하며"
      }
    ]
  },
  {
    "id": "h-1018",
    "month": 10,
    "day": 18,
    "name": "한국 산의 날",
    "englishName": "Mountain Day",
    "flag": "⛰️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "단풍 물든 산을 등산하며 절경을 감상하는 날입니다.",
    "story": "한국 산의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Climb Ev'ry Mountain",
        "artist": "Sound of Music",
        "genre": "Pop / Curation",
        "youtubeId": "RkqTzNnJq4M",
        "reason": "산을 오르며 꿈을 향해"
      }
    ]
  },
  {
    "id": "h-1019",
    "month": 10,
    "day": 19,
    "name": "국제 진토닉의 날",
    "englishName": "Gin & Tonic Day",
    "flag": "🍸",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "청량한 진토닉에 라임을 띄워 마시는 날입니다.",
    "story": "국제 진토닉의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Gin and Juice",
        "artist": "Snoop Dogg",
        "genre": "Pop / Curation",
        "youtubeId": "DI3yXg-sX5c",
        "reason": "깔끔한 칵테일 그루브"
      }
    ]
  },
  {
    "id": "h-1020",
    "month": 10,
    "day": 20,
    "name": "세계 토이 카메라의 날",
    "englishName": "Toy Camera Day",
    "flag": "📷",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "토이 카메라의 빛 번짐과 빈티지 색감을 즐기는 날입니다.",
    "story": "세계 토이 카메라의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Photograph",
        "artist": "Ed Sheeran",
        "genre": "Pop / Curation",
        "youtubeId": "nSDgHBxUbVQ",
        "reason": "사진 속에 박제된 추억"
      }
    ]
  },
  {
    "id": "h-1021",
    "month": 10,
    "day": 21,
    "name": "단추 세기의 날",
    "englishName": "Count Your Buttons Day",
    "flag": "🔘",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "옷에 달린 단추들을 하나씩 세어보는 날입니다.",
    "story": "단추 세기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Button Up Your Overcoat",
        "artist": "Helen Kane",
        "genre": "Pop / Curation",
        "youtubeId": "JErVP6xLZwg",
        "reason": "단추를 채우는 빈티지 송"
      }
    ]
  },
  {
    "id": "h-1022",
    "month": 10,
    "day": 22,
    "name": "견과류의 날",
    "englishName": "Nut Day",
    "flag": "🥜🌰",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "고소한 아몬드와 호두를 씹으며 건강을 챙기는 날입니다.",
    "story": "견과류의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Nutcracker Suite",
        "artist": "Tchaikovsky",
        "genre": "Pop / Curation",
        "youtubeId": "M8J8urC_8Ac",
        "reason": "호두까기 인형의 왈츠"
      }
    ]
  },
  {
    "id": "h-1023",
    "month": 10,
    "day": 23,
    "name": "설표의 날",
    "englishName": "Snow Leopard Day",
    "flag": "🐆❄️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신비로운 눈표범의 보존을 기원하는 날입니다.",
    "story": "설표의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Snowman",
        "artist": "Sia",
        "genre": "Pop / Curation",
        "youtubeId": "gset79KMmt0",
        "reason": "설원의 신비로움"
      }
    ]
  },
  {
    "id": "h-1024",
    "month": 10,
    "day": 24,
    "name": "세계 캥거루의 날",
    "englishName": "World Kangaroo Day",
    "flag": "🦘",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "캥거루처럼 씩씩하게 뛰어오르는 호주 동물 축제입니다.",
    "story": "세계 캥거루의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Down Under",
        "artist": "Men at Work",
        "genre": "Pop / Curation",
        "youtubeId": "XfR9iY5y94s",
        "reason": "캥거루가 뛰노는 호주"
      }
    ]
  },
  {
    "id": "h-1025",
    "month": 10,
    "day": 25,
    "name": "세계 파스타의 날",
    "englishName": "World Pasta Day",
    "flag": "🍝",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "바질 페스토와 토마토 파스타를 즐기는 미식의 날입니다.",
    "story": "세계 파스타의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bella Notte",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "F9d_W6S8f5o",
        "reason": "스파게티를 나누어 먹는 밤"
      }
    ]
  },
  {
    "id": "h-1026",
    "month": 10,
    "day": 26,
    "name": "양 안아주기의 날",
    "englishName": "Hug a Sheep Day",
    "flag": "🐑",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "폭신한 양들을 포근하게 안아주는 힐링 데이입니다.",
    "story": "양 안아주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Fluffy Clouds",
        "artist": "Acoustic",
        "genre": "Pop / Curation",
        "youtubeId": "m4n3i0vVbQo",
        "reason": "폭신한 구름양 같은 어쿠스틱"
      }
    ]
  },
  {
    "id": "h-1027",
    "month": 10,
    "day": 27,
    "name": "국제 테디베어의 날",
    "englishName": "Teddy Bear Day",
    "flag": "🧸",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "침대 곁을 지켜주던 곰 인형 테디베어의 날입니다.",
    "story": "국제 테디베어의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Teddy Bear",
        "artist": "STAYC",
        "genre": "Pop / Curation",
        "youtubeId": "gM2p3p5_iZ0",
        "reason": "귀여운 테디베어 팝"
      }
    ]
  },
  {
    "id": "h-1028",
    "month": 10,
    "day": 28,
    "name": "초콜릿의 날",
    "englishName": "Chocolate Day",
    "flag": "🍫",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "달콤한 초콜릿을 입안 가득 녹여 먹는 날입니다.",
    "story": "초콜릿의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Chocolate",
        "artist": "The 1975",
        "genre": "Pop / Curation",
        "youtubeId": "FfBKqaVkOD0",
        "reason": "중독적인 초콜릿 비트"
      }
    ]
  },
  {
    "id": "h-1029",
    "month": 10,
    "day": 29,
    "name": "인터넷의 날",
    "englishName": "Internet Day",
    "flag": "🌐💻",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "최초의 인터넷 메시지 전송을 기념하는 날입니다.",
    "story": "인터넷의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Virtual Insanity",
        "artist": "Jamiroquai",
        "genre": "Pop / Curation",
        "youtubeId": "4JkIs37a2JE",
        "reason": "디지털 세상 속 그루브"
      }
    ]
  },
  {
    "id": "h-1030",
    "month": 10,
    "day": 30,
    "name": "전애인에게 문자하는 날",
    "englishName": "Text Your Ex Day",
    "flag": "📱💬",
    "isQuirky": true,
    "category": "quirky",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"자니...?\" 늦은 밤 과거의 그 사람에게 톡을 보내볼까 고민하는 날입니다.",
    "story": "전애인에게 문자하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "We Don't Talk Anymore",
        "artist": "Charlie Puth",
        "genre": "Pop / Curation",
        "youtubeId": "3AtDnEC4zak",
        "reason": "더 이상 연락하지 않는 우리"
      }
    ]
  },
  {
    "id": "h-1031",
    "month": 10,
    "day": 31,
    "name": "마술의 날",
    "englishName": "Magic Day",
    "flag": "🪄🎃",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "환상적인 마술 트릭과 할로윈 파티를 즐기는 날입니다.",
    "story": "마술의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Magic",
        "artist": "Coldplay",
        "genre": "Pop / Curation",
        "youtubeId": "1PvBc2DgKtE",
        "reason": "마법처럼 스며드는 선율"
      }
    ]
  },
  {
    "id": "h-1101",
    "month": 11,
    "day": 1,
    "name": "반려동물 위해 요리하는 날",
    "englishName": "Cook for Pets Day",
    "flag": "🍳🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "댕냥이를 위해 특식을 정성스레 만들어주는 날입니다.",
    "story": "반려동물 위해 요리하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cooking Song",
        "artist": "Ratatouille OST",
        "genre": "Pop / Curation",
        "youtubeId": "2FflxUf_r7g",
        "reason": "신나는 요리 시간"
      }
    ]
  },
  {
    "id": "h-1102",
    "month": 11,
    "day": 2,
    "name": "동그라미 찾기의 날",
    "englishName": "Look for Circles Day",
    "flag": "⭕",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "일상 속 둥글둥글 완벽한 원형 형태를 찾아보는 날입니다.",
    "story": "동그라미 찾기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Circles",
        "artist": "Post Malone",
        "genre": "Pop / Curation",
        "youtubeId": "wXhTHyIgQ_U",
        "reason": "완벽한 멜로디의 원"
      }
    ]
  },
  {
    "id": "h-1103",
    "month": 11,
    "day": 3,
    "name": "샌드위치의 날",
    "englishName": "Sandwich Day",
    "flag": "🥪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "햄과 치즈를 두툼하게 넣은 샌드위치를 먹는 날입니다.",
    "story": "샌드위치의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Peanut Butter Jelly Time",
        "artist": "Buckwheat Boyz",
        "genre": "Pop / Curation",
        "youtubeId": "s8MDNFaGfT4",
        "reason": "신나는 샌드위치 파티"
      }
    ]
  },
  {
    "id": "h-1104",
    "month": 11,
    "day": 4,
    "name": "사탕의 날",
    "englishName": "Candy Day",
    "flag": "🍬🍭",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "알록달록 막대사탕을 물고 달콤함을 굴리는 날입니다.",
    "story": "사탕의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Candy",
        "artist": "NCT DREAM",
        "genre": "Pop / Curation",
        "youtubeId": "zuoSm2JZXyo",
        "reason": "달콤상큼한 캔디 사운드"
      }
    ]
  },
  {
    "id": "h-1105",
    "month": 11,
    "day": 5,
    "name": "중국 음식 테이크아웃의 날",
    "englishName": "Chinese Takeout Day",
    "flag": "🥡🥢",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "종이 박스에 담긴 중화요리를 젓가락으로 먹는 날입니다.",
    "story": "중국 음식 테이크아웃의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Kung Fu Fighting",
        "artist": "Carl Douglas",
        "genre": "Pop / Curation",
        "youtubeId": "bmfudW7rbG0",
        "reason": "불맛 가득한 디스코"
      }
    ]
  },
  {
    "id": "h-1106",
    "month": 11,
    "day": 6,
    "name": "나침반없이 고립되기의 날",
    "englishName": "Lost Without a Compass Day",
    "flag": "🧭🏕️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "지도 없이 발길 닿는 대로 새로운 길을 걷는 날입니다.",
    "story": "나침반없이 고립되기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lost Stars",
        "artist": "Adam Levine",
        "genre": "Pop / Curation",
        "youtubeId": "cL4u65XXgoA",
        "reason": "길 잃은 별들이 찾는 빛"
      }
    ]
  },
  {
    "id": "h-1107",
    "month": 11,
    "day": 7,
    "name": "곰 안아주기의 날",
    "englishName": "Hug a Bear Day",
    "flag": "🐻🫂",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "커다란 곰 인형을 가슴에 품고 온기를 느끼는 날입니다.",
    "story": "곰 안아주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bare Necessities",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "08NlhjpVFsU",
        "reason": "곰 발루의 여유로운 노래"
      }
    ]
  },
  {
    "id": "h-1108",
    "month": 11,
    "day": 8,
    "name": "카푸치노의 날",
    "englishName": "Cappuccino Day",
    "flag": "☕✨",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80",
    "description": "시나몬 가루를 솔솔 뿌린 카푸치노를 마시는 날입니다.",
    "story": "카푸치노의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Coffee",
        "artist": "beabadoobee",
        "genre": "Pop / Curation",
        "youtubeId": "2FflxUf_r7g",
        "reason": "부드러운 카푸치노 한 모금"
      }
    ]
  },
  {
    "id": "h-1109",
    "month": 11,
    "day": 9,
    "name": "미술관 방문하는 날",
    "englishName": "Art Museum Day",
    "flag": "🖼️🎨",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "갤러리에서 거장들의 명화를 감상하며 영감을 채우는 날입니다.",
    "story": "미술관 방문하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Mona Lisa",
        "artist": "Nat King Cole",
        "genre": "Pop / Curation",
        "youtubeId": "hwacxSBU4Vg",
        "reason": "신비로운 명화의 선율"
      }
    ]
  },
  {
    "id": "h-1110",
    "month": 11,
    "day": 10,
    "name": "세서미 스트리트의 날",
    "englishName": "Sesame Street Day",
    "flag": "🍪👹",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "엘모와 쿠키몬스터가 사는 세서미 스트리트의 날입니다.",
    "story": "세서미 스트리트의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sesame Street Theme",
        "artist": "Sesame Street",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "동심 가득한 인형극"
      }
    ]
  },
  {
    "id": "h-1111",
    "month": 11,
    "day": 11,
    "name": "메탈의 날",
    "englishName": "Metal Day",
    "flag": "🎸⚡",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "앰프 볼륨을 최대로 올리고 헤드뱅잉을 즐기는 날입니다.",
    "story": "메탈의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Master of Puppets",
        "artist": "Metallica",
        "genre": "Pop / Curation",
        "youtubeId": "E0ozmU9cJDg",
        "reason": "헤비메탈의 절대 전설"
      }
    ]
  },
  {
    "id": "h-1112",
    "month": 11,
    "day": 12,
    "name": "멋진 쥐와 생쥐의 날",
    "englishName": "Fancy Rat Day",
    "flag": "🐭🧀",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "작고 영리한 생쥐 친구들의 매력을 재발견하는 날입니다.",
    "story": "멋진 쥐와 생쥐의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Ben",
        "artist": "Michael Jackson",
        "genre": "Pop / Curation",
        "youtubeId": "T1dAQN5QcZU",
        "reason": "작은 생쥐 벤을 향한 우정"
      }
    ]
  },
  {
    "id": "h-1113",
    "month": 11,
    "day": 13,
    "name": "뮤지션 안아주기의 날",
    "englishName": "Hug a Musician Day",
    "flag": "🎻🫂",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "영혼을 위로해 주는 음악가들에게 포옹을 건네는 날입니다.",
    "story": "뮤지션 안아주기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Thank You for the Music",
        "artist": "ABBA",
        "genre": "Pop / Curation",
        "youtubeId": "0dcbw4IEY5w",
        "reason": "음악을 선물해 준 당신께"
      }
    ]
  },
  {
    "id": "h-1114",
    "month": 11,
    "day": 14,
    "name": "피클의 날",
    "englishName": "Pickle Day",
    "flag": "🥒",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아삭아삭 새콤달콤한 오이 피클을 먹는 날입니다.",
    "story": "피클의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Green Onions",
        "artist": "Booker T.",
        "genre": "Pop / Curation",
        "youtubeId": "0oox9bJaGJ8",
        "reason": "아삭한 소울 그루브"
      }
    ]
  },
  {
    "id": "h-1115",
    "month": 11,
    "day": 15,
    "name": "냉장고 정리하는 날",
    "englishName": "Clean Refrigerator Day",
    "flag": "🧊🧼",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "냉장고를 말끔하게 비워내고 청소하는 날입니다.",
    "story": "냉장고 정리하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Rather Be",
        "artist": "Clean Bandit",
        "genre": "Pop / Curation",
        "youtubeId": "m-M1AtrxztU",
        "reason": "속 시원하게 비워내는 댄스"
      }
    ]
  },
  {
    "id": "h-1116",
    "month": 11,
    "day": 16,
    "name": "곰과 파티하는 날",
    "englishName": "Party with Bear Day",
    "flag": "🐻🎉",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "곰 인형과 함께 티파티를 여는 귀여운 날입니다.",
    "story": "곰과 파티하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Teddy Bears' Picnic",
        "artist": "Children Classic",
        "genre": "Pop / Curation",
        "youtubeId": "dZANKFxrvIU",
        "reason": "곰 인형들의 소풍 파티"
      }
    ]
  },
  {
    "id": "h-1117",
    "month": 11,
    "day": 17,
    "name": "홈메이드 빵의 날",
    "englishName": "Homemade Bread Day",
    "flag": "🍞🥖",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "갓 구운 따끈따끈한 홈메이드 식빵을 먹는 날입니다.",
    "story": "홈메이드 빵의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Bread and Butter",
        "artist": "The Newbeats",
        "genre": "Pop / Curation",
        "youtubeId": "yYvkICbTZIQ",
        "reason": "고소한 버터 빵 노래"
      }
    ]
  },
  {
    "id": "h-1118",
    "month": 11,
    "day": 18,
    "name": "공주의 날",
    "englishName": "Princess Day",
    "flag": "👑✨",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "디즈니 공주처럼 자신을 소중하게 아껴주는 날입니다.",
    "story": "공주의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "A Whole New World",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "eitDnP0_83k",
        "reason": "환상의 양탄자 듀엣"
      }
    ]
  },
  {
    "id": "h-1119",
    "month": 11,
    "day": 19,
    "name": "세계 화장실의 날",
    "englishName": "World Toilet Day",
    "flag": "🚽",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "위생과 안전한 화장실의 소중함을 알리는 UN의 날입니다.",
    "story": "세계 화장실의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Splish Splash",
        "artist": "Bobby Darin",
        "genre": "Pop / Curation",
        "youtubeId": "4KmKkIxFgU4",
        "reason": "물소리와 함께 신나는 팝"
      }
    ]
  },
  {
    "id": "h-1120",
    "month": 11,
    "day": 20,
    "name": "컴퓨터에게 이름 지어주는 날",
    "englishName": "Name Your PC Day",
    "flag": "💻🤖",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "내 노트북과 PC에 특별한 별명을 지어주는 날입니다.",
    "story": "컴퓨터에게 이름 지어주는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Computer Love",
        "artist": "Kraftwerk",
        "genre": "Pop / Curation",
        "youtubeId": "ZtWTUt2RZh0",
        "reason": "전자기기와 나누는 낭만"
      }
    ]
  },
  {
    "id": "h-1121",
    "month": 11,
    "day": 21,
    "name": "세계 텔레비전의 날",
    "englishName": "World Television Day",
    "flag": "📺",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "거실 브라운관 앞으로 모이게 했던 TV 문화의 날입니다.",
    "story": "세계 텔레비전의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Video Killed the Radio Star",
        "artist": "The Buggles",
        "genre": "Pop / Curation",
        "youtubeId": "W8r-tX3W5KA",
        "reason": "TV 시대 개막의 명곡"
      }
    ]
  },
  {
    "id": "h-1122",
    "month": 11,
    "day": 22,
    "name": "주근깨 사랑하기의 날",
    "englishName": "Love Your Freckles Day",
    "flag": "😊✨",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "뺨 위의 사랑스러운 주근깨와 개성을 찬미하는 날입니다.",
    "story": "주근깨 사랑하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Scars To Your Beautiful",
        "artist": "Alessia Cara",
        "genre": "Pop / Curation",
        "youtubeId": "MWASeaYuHZo",
        "reason": "있는 그대로 아름다운 당신"
      }
    ]
  },
  {
    "id": "h-1123",
    "month": 11,
    "day": 23,
    "name": "피보나치 수열의 날",
    "englishName": "Fibonacci Day",
    "flag": "🌀📐",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "11/23 황금비율 피보나치 수열의 신비를 찬양하는 날입니다.",
    "story": "피보나치 수열의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lateralus",
        "artist": "Tool",
        "genre": "Pop / Curation",
        "youtubeId": "_tcW-j7KFgY",
        "reason": "피보나치 박자의 록"
      }
    ]
  },
  {
    "id": "h-1124",
    "month": 11,
    "day": 24,
    "name": "요정 빵의 날",
    "englishName": "Fairy Bread Day",
    "flag": "🧚🍞",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "식빵 위에 무지개 스프링클을 뿌려 먹는 호주 디저트 날입니다.",
    "story": "요정 빵의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar Sugar",
        "artist": "The Archies",
        "genre": "Pop / Curation",
        "youtubeId": "h9nE2spF_44",
        "reason": "무지개 사탕가루 팝"
      }
    ]
  },
  {
    "id": "h-1125",
    "month": 11,
    "day": 25,
    "name": "일본 좋은 쌍둥이의 날",
    "englishName": "Good Twins Day",
    "flag": "👯‍♂️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "똑 닮은 쌍둥이들의 우애를 축하하는 날입니다.",
    "story": "일본 좋은 쌍둥이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Twin",
        "artist": "Christian Kuria",
        "genre": "Pop / Curation",
        "youtubeId": "o1sUaVJUeB0",
        "reason": "닮은 영혼의 하모니"
      }
    ]
  },
  {
    "id": "h-1126",
    "month": 11,
    "day": 26,
    "name": "꼬똥 드 툴레아의 날",
    "englishName": "Coton de Tulear Day",
    "flag": "🐩🤍",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "목화솜처럼 하얗고 부드러운 강아지 꼬똥의 날입니다.",
    "story": "꼬똥 드 툴레아의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Cotton Fields",
        "artist": "CCR",
        "genre": "Pop / Curation",
        "youtubeId": "cGa3zFRterI",
        "reason": "새하얀 목화솜 들판"
      }
    ]
  },
  {
    "id": "h-1127",
    "month": 11,
    "day": 27,
    "name": "거북이 입양의 날",
    "englishName": "Turtle Adoption Day",
    "flag": "🐢",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "느리지만 장수하는 거북이를 보호하고 입양하는 날입니다.",
    "story": "거북이 입양의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Happy Together",
        "artist": "The Turtles",
        "genre": "Pop / Curation",
        "youtubeId": "mRCe5L1imxg",
        "reason": "거북이 밴드의 행복"
      }
    ]
  },
  {
    "id": "h-1128",
    "month": 11,
    "day": 28,
    "name": "붉은 행성의 날",
    "englishName": "Red Planet Day",
    "flag": "🔴🪐",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "신비로운 붉은 화성을 올려다보는 날입니다.",
    "story": "붉은 행성의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Life on Mars?",
        "artist": "David Bowie",
        "genre": "Pop / Curation",
        "youtubeId": "AZKcl4-tcuo",
        "reason": "화성에서의 삶을 노래한 곡"
      }
    ]
  },
  {
    "id": "h-1129",
    "month": 11,
    "day": 29,
    "name": "국제 재규어의 날",
    "englishName": "Jaguar Day",
    "flag": "🐆🌿",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아마존의 제왕 재규어의 용맹함을 기리는 날입니다.",
    "story": "국제 재규어의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Roar",
        "artist": "Katy Perry",
        "genre": "Pop / Curation",
        "youtubeId": "CevxZvSJLk8",
        "reason": "정글 제왕의 포효"
      }
    ]
  },
  {
    "id": "h-1130",
    "month": 11,
    "day": 30,
    "name": "괜찮으니 집에 있는 날",
    "englishName": "Stay Home Day",
    "flag": "🏠🛋️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "집에서 귤 까먹으며 오롯이 나만의 휴식을 취하는 날입니다.",
    "story": "괜찮으니 집에 있는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Home",
        "artist": "Edward Sharpe",
        "genre": "Pop / Curation",
        "youtubeId": "DHEOF_rcND8",
        "reason": "가장 아늑한 내 집"
      }
    ]
  },
  {
    "id": "h-1201",
    "month": 12,
    "day": 1,
    "name": "빨간사과 먹는 날",
    "englishName": "Eat a Red Apple Day",
    "flag": "🍎",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "아삭하고 과즙 터지는 빨간 사과를 베어 무는 날입니다.",
    "story": "빨간사과 먹는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Apple",
        "artist": "GFRIEND",
        "genre": "Pop / Curation",
        "youtubeId": "X_9V_TqM8qQ",
        "reason": "매혹적인 사과의 향기"
      }
    ]
  },
  {
    "id": "h-1202",
    "month": 12,
    "day": 2,
    "name": "믹스견의 날",
    "englishName": "National Mutt Day",
    "flag": "🐕🐶",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80",
    "description": "세상에 단 하나뿐인 매력의 믹스견들을 사랑하는 날입니다.",
    "story": "믹스견의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Count on Me",
        "artist": "Bruno Mars",
        "genre": "Pop / Curation",
        "youtubeId": "YcQvp31n6i4",
        "reason": "언제나 곁에 있는 단짝"
      }
    ]
  },
  {
    "id": "h-1203",
    "month": 12,
    "day": 3,
    "name": "선물 만드는 날",
    "englishName": "Make a Gift Day",
    "flag": "🎁✂️",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "정성 가득한 손편지와 선물을 직접 만들어주는 날입니다.",
    "story": "선물 만드는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Give Love",
        "artist": "AKMU",
        "genre": "Pop / Curation",
        "youtubeId": "x2XX3nuh40g",
        "reason": "마음을 나누는 선물"
      }
    ]
  },
  {
    "id": "h-1204",
    "month": 12,
    "day": 4,
    "name": "산타명단의 날",
    "englishName": "Santa's List Day",
    "flag": "🎅📜",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    "description": "산타클로스가 착한 아이 명단을 점검하는 설레는 날입니다.",
    "story": "산타명단의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Santa Claus Is Comin'",
        "artist": "Mariah Carey",
        "genre": "Pop / Curation",
        "youtubeId": "nlR0MkrRklg",
        "reason": "산타 할아버지는 알고 계신대"
      }
    ]
  },
  {
    "id": "h-1205",
    "month": 12,
    "day": 5,
    "name": "욕조파티의 날",
    "englishName": "Bathtub Party Day",
    "flag": "🛁🎉",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "거품 목욕제를 풀고 캔들을 켠 채 홈스파를 즐기는 날입니다.",
    "story": "욕조파티의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Splish Splash",
        "artist": "Bobby Darin",
        "genre": "Pop / Curation",
        "youtubeId": "4KmKkIxFgU4",
        "reason": "욕조 안 거품 파티"
      }
    ]
  },
  {
    "id": "h-1206",
    "month": 12,
    "day": 6,
    "name": "내 신발 신기의 날",
    "englishName": "Put on Own Shoes Day",
    "flag": "👟👞",
    "isQuirky": true,
    "category": "quirky",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "가장 편안하고 좋아하는 내 신발을 신고 걷는 날입니다.",
    "story": "내 신발 신기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "These Boots Are Made for Walkin'",
        "artist": "Nancy Sinatra",
        "genre": "Pop / Curation",
        "youtubeId": "SbyAZQ45uww",
        "reason": "당당한 내 걸음"
      }
    ]
  },
  {
    "id": "h-1207",
    "month": 12,
    "day": 7,
    "name": "솜사탕의 날",
    "englishName": "Cotton Candy Day",
    "flag": "☁️🍭",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "구름처럼 몽실몽실 사르르 녹아내리는 솜사탕의 날입니다.",
    "story": "솜사탕의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar Sugar",
        "artist": "The Archies",
        "genre": "Pop / Curation",
        "youtubeId": "h9nE2spF_44",
        "reason": "사르르 녹는 달콤함"
      }
    ]
  },
  {
    "id": "h-1208",
    "month": 12,
    "day": 8,
    "name": "시간 여행자인 척 하는 날",
    "englishName": "Time Traveler Day",
    "flag": "⏳🕰️",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "\"지금이 몇 년도죠?!\" 타임머신을 타고 온 척 연기하는 날입니다.",
    "story": "시간 여행자인 척 하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Time Warp",
        "artist": "Rocky Horror OST",
        "genre": "Pop / Curation",
        "youtubeId": "tkplPbd2f60",
        "reason": "신나는 타임워프 댄스"
      }
    ]
  },
  {
    "id": "h-1209",
    "month": 12,
    "day": 9,
    "name": "라마의 날",
    "englishName": "Llama Day",
    "flag": "🦙",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "안데스 산맥의 털복숭이 귀여운 라마를 찬양하는 날입니다.",
    "story": "라마의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "The Llama Song",
        "artist": "Internet Classic",
        "genre": "Pop / Curation",
        "youtubeId": "bHNczNVxTrs",
        "reason": "유쾌한 라마송"
      }
    ]
  },
  {
    "id": "h-1210",
    "month": 12,
    "day": 10,
    "name": "라거 맥주의 날",
    "englishName": "Lager Day",
    "flag": "🍺",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "시원한 황금빛 거품의 라거 맥주로 피로를 씻는 날입니다.",
    "story": "라거 맥주의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Beer Never Broke My Heart",
        "artist": "Luke Combs",
        "genre": "Pop / Curation",
        "youtubeId": "7ysPgG4j_eY",
        "reason": "시원한 맥주 앤섬"
      }
    ]
  },
  {
    "id": "h-1211",
    "month": 12,
    "day": 11,
    "name": "동물에게 음식 배달하는 날",
    "englishName": "Food Drive for Animals",
    "flag": "🥣🐾",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "길고양이와 유기동물들에게 따뜻한 사료를 배달하는 날입니다.",
    "story": "동물에게 음식 배달하는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lean on Me",
        "artist": "Bill Withers",
        "genre": "Pop / Curation",
        "youtubeId": "fOZ-MySzAac",
        "reason": "따스한 위로와 나눔"
      }
    ]
  },
  {
    "id": "h-1212",
    "month": 12,
    "day": 12,
    "name": "진저브레드 집의 날",
    "englishName": "Gingerbread House Day",
    "flag": "🏠🍪",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "생강 쿠키와 아이싱으로 동화 속 과자 집을 짓는 날입니다.",
    "story": "진저브레드 집의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sugar Plum Fairy",
        "artist": "Pentatonix",
        "genre": "Pop / Curation",
        "youtubeId": "Z_vEadXzIeE",
        "reason": "과자 왕국 요정의 노래"
      }
    ]
  },
  {
    "id": "h-1213",
    "month": 12,
    "day": 13,
    "name": "분실물 보관소의 날",
    "englishName": "Lost and Found Day",
    "flag": "🔎🧳",
    "isQuirky": true,
    "category": "quirky",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "잃어버렸던 물건과 추억을 기적처럼 다시 찾는 날입니다.",
    "story": "분실물 보관소의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Lost Stars",
        "artist": "Maroon 5",
        "genre": "Pop / Curation",
        "youtubeId": "cL4u65XXgoA",
        "reason": "잃어버린 마음을 찾아"
      }
    ]
  },
  {
    "id": "h-1214",
    "month": 12,
    "day": 14,
    "name": "원숭이의 날",
    "englishName": "Monkey Day",
    "flag": "🐒🍌",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "장난기 넘치는 원숭이들의 생태를 축하하는 날입니다.",
    "story": "원숭이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "I Wanna Be Like You",
        "artist": "Disney",
        "genre": "Pop / Curation",
        "youtubeId": "9JDzlhW3XTM",
        "reason": "원숭이 왕의 스윙 재즈"
      }
    ]
  },
  {
    "id": "h-1215",
    "month": 12,
    "day": 15,
    "name": "진주 착용하기의 날",
    "englishName": "Wear Pearls Day",
    "flag": "🦪✨",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "은은한 빛을 내는 진주 목걸이로 우아함을 뽐내는 날입니다.",
    "story": "진주 착용하기의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Diamonds and Pearls",
        "artist": "Prince",
        "genre": "Pop / Curation",
        "youtubeId": "h7P3X7DqS2E",
        "reason": "프린스의 우아한 명곡"
      }
    ]
  },
  {
    "id": "h-1216",
    "month": 12,
    "day": 16,
    "name": "바보같은 장난감의 날",
    "englishName": "Silly Toy Day",
    "flag": "🪀🤪",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "소리 나는 닭 인형 등 웃긴 장난감을 가지고 노는 날입니다.",
    "story": "바보같은 장난감의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Barbie Girl",
        "artist": "Aqua",
        "genre": "Pop / Curation",
        "youtubeId": "ZyhrYis509A",
        "reason": "장난감 세상의 댄스"
      }
    ]
  },
  {
    "id": "h-1217",
    "month": 12,
    "day": 17,
    "name": "메이플 시럽의 날",
    "englishName": "Maple Syrup Day",
    "flag": "🥞🍁",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "팬케이크 위에 단풍나무 메이플 시럽을 뿌려 먹는 날입니다.",
    "story": "메이플 시럽의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sweet Creature",
        "artist": "Harry Styles",
        "genre": "Pop / Curation",
        "youtubeId": "8uD6s-X3590",
        "reason": "달콤한 메이플 시럽 멜로디"
      }
    ]
  },
  {
    "id": "h-1218",
    "month": 12,
    "day": 18,
    "name": "눈송이 감사의 날",
    "englishName": "Flake Appreciation Day",
    "flag": "❄️",
    "isQuirky": true,
    "category": "pet_nature",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    "description": "하늘에서 내리는 육각형 눈꽃송이 결정을 관찰하는 날입니다.",
    "story": "눈송이 감사의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Let It Snow",
        "artist": "Dean Martin",
        "genre": "Pop / Curation",
        "youtubeId": "mN7LW0Y00kE",
        "reason": "포근한 겨울 눈송이"
      }
    ]
  },
  {
    "id": "h-1219",
    "month": 12,
    "day": 19,
    "name": "이모의 날",
    "englishName": "National Aunts Day",
    "flag": "👩‍🦰💖",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "엄마처럼 다정하고 든든한 우리 이모에게 감사하는 날입니다.",
    "story": "이모의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Dear No One",
        "artist": "Tori Kelly",
        "genre": "Pop / Curation",
        "youtubeId": "njmCUJ94lUM",
        "reason": "포근한 가족의 온기"
      }
    ]
  },
  {
    "id": "h-1220",
    "month": 12,
    "day": 20,
    "name": "어글리 크리스마스 스웨터 날",
    "englishName": "Ugly Sweater Day",
    "flag": "🧶🦌",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    "description": "촌스러운 루돌프 니트를 입고 즐기는 파티의 날입니다.",
    "story": "어글리 크리스마스 스웨터 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Underneath the Tree",
        "artist": "Kelly Clarkson",
        "genre": "Pop / Curation",
        "youtubeId": "YfF1SGB3SUQ",
        "reason": "어글리 니트 파티송"
      }
    ]
  },
  {
    "id": "h-1221",
    "month": 12,
    "day": 21,
    "name": "십자말풀이 퍼즐의 날",
    "englishName": "Crossword Puzzle Day",
    "flag": "📰✏️",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "chill",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "가로 세로 힌트를 읽으며 단어를 맞추는 퍼즐의 날입니다.",
    "story": "십자말풀이 퍼즐의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Wordplay",
        "artist": "Jason Mraz",
        "genre": "Pop / Curation",
        "youtubeId": "2eGWW8M_n6Y",
        "reason": "재치 넘치는 언어유희"
      }
    ]
  },
  {
    "id": "h-1222",
    "month": 12,
    "day": 22,
    "name": "쿠키 교환의 날",
    "englishName": "Cookie Exchange Day",
    "flag": "🍪🔄",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "친구들과 직접 구운 쿠키 상자를 서로 맞바꾸는 날입니다.",
    "story": "쿠키 교환의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Sweet Tooth",
        "artist": "Cavetown",
        "genre": "Pop / Curation",
        "youtubeId": "qA19LdYy0pE",
        "reason": "달콤한 쿠키 교환"
      }
    ]
  },
  {
    "id": "h-1223",
    "month": 12,
    "day": 23,
    "name": "크리스마스 영화 마라톤의 날",
    "englishName": "Movie Marathon Day",
    "flag": "🎬🍿",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    "description": "<나 홀로 집에>를 팝콘과 함께 밤새 정주행하는 날입니다.",
    "story": "크리스마스 영화 마라톤의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Somewhere in My Memory",
        "artist": "John Williams",
        "genre": "Pop / Curation",
        "youtubeId": "5kHH6P2lQ6U",
        "reason": "나 홀로 집에 OST"
      }
    ]
  },
  {
    "id": "h-1224",
    "month": 12,
    "day": 24,
    "name": "마지막 쇼핑의 날",
    "englishName": "Last Minute Shopping Day",
    "flag": "🛍️🎄",
    "isQuirky": false,
    "category": "pop_culture",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "산타 양말 선물을 사러 달려가는 설레는 이브 쇼핑 날입니다.",
    "story": "마지막 쇼핑의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Santa Tell Me",
        "artist": "Ariana Grande",
        "genre": "Pop / Curation",
        "youtubeId": "nlR0MkrRklg",
        "reason": "설레는 성탄 이브 팝"
      }
    ]
  },
  {
    "id": "h-1225",
    "month": 12,
    "day": 25,
    "name": "메리 크리스마스!",
    "englishName": "Merry Christmas",
    "flag": "🎄🎅",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "romantic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&auto=format&fit=crop&q=80",
    "description": "트리 불빛 아래 사랑과 평화를 전하는 성탄절입니다.",
    "story": "메리 크리스마스!을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "All I Want for Christmas Is You",
        "artist": "Mariah Carey",
        "genre": "Pop / Curation",
        "youtubeId": "yXQViqx6GMY",
        "reason": "영원한 성탄절 연금송"
      }
    ]
  },
  {
    "id": "h-1226",
    "month": 12,
    "day": 26,
    "name": "지팡이 사탕의 날",
    "englishName": "Candy Cane Day",
    "flag": "🦯🍬",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "빨강 하양 줄무늬의 페퍼민트 캔디케인을 맛보는 날입니다.",
    "story": "지팡이 사탕의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Candy Cane Lane",
        "artist": "Sia",
        "genre": "Pop / Curation",
        "youtubeId": "x6d3z-P3WdE",
        "reason": "지팡이 사탕 거리"
      }
    ]
  },
  {
    "id": "h-1227",
    "month": 12,
    "day": 27,
    "name": "과일 케이크의 날",
    "englishName": "Fruitcake Day",
    "flag": "🎂🍒",
    "isQuirky": true,
    "category": "food_fun",
    "mood": "healing",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&auto=format&fit=crop&q=80",
    "description": "말린 과일과 견과류를 넣은 전통 과일 케이크의 날입니다.",
    "story": "과일 케이크의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Last Christmas",
        "artist": "Wham!",
        "genre": "Pop / Curation",
        "youtubeId": "E8gmARGvPlI",
        "reason": "아련한 성탄의 추억"
      }
    ]
  },
  {
    "id": "h-1228",
    "month": 12,
    "day": 28,
    "name": "카드 놀이의 날",
    "englishName": "Card Playing Day",
    "flag": "🃏🎴",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "온 가족이 둘러앉아 원카드와 보드게임을 하는 날입니다.",
    "story": "카드 놀이의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Poker Face",
        "artist": "Lady Gaga",
        "genre": "Pop / Curation",
        "youtubeId": "bESGLojXLTc",
        "reason": "포커페이스 카드 게임"
      }
    ]
  },
  {
    "id": "h-1229",
    "month": 12,
    "day": 29,
    "name": "틱톡의 날",
    "englishName": "Tick Tock Day",
    "flag": "⏱️⌛",
    "isQuirky": true,
    "category": "quirky",
    "mood": "nostalgic",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "올해가 이틀 남았음을 알리는 시계 소리에 귀 기울이는 날입니다.",
    "story": "틱톡의 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Tik Tok",
        "artist": "Kesha",
        "genre": "Pop / Curation",
        "youtubeId": "iP6XpLMQ2cs",
        "reason": "시간의 째깍거림"
      }
    ]
  },
  {
    "id": "h-1230",
    "month": 12,
    "day": 30,
    "name": "계획 세우는 날",
    "englishName": "Last Minute Changes Day",
    "flag": "📝🎯",
    "isQuirky": false,
    "category": "love_friend",
    "mood": "passionate",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "새해를 위해 다이어리에 버킷리스트를 적는 날입니다.",
    "story": "계획 세우는 날을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "시작 (Start Over)",
        "artist": "가호 (Gaho)",
        "genre": "Pop / Curation",
        "youtubeId": "O0StKlRHVeE",
        "reason": "새로운 시작의 다짐"
      }
    ]
  },
  {
    "id": "h-1231",
    "month": 12,
    "day": 31,
    "name": "운 없는 날 & 새해 전야",
    "englishName": "Unlucky Day & New Year's Eve",
    "flag": "🍀🎆",
    "isQuirky": true,
    "category": "quirky",
    "mood": "excited",
    "country": "전 세계",
    "coverImage": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    "description": "모든 불운을 털어버리고 3,2,1 카운트다운을 외치는 밤입니다.",
    "story": "운 없는 날 & 새해 전야을(를) 맞이하여 특별한 분위기와 함께 음악을 감상해보세요.",
    "songs": [
      {
        "title": "Don't Stop Me Now",
        "artist": "Queen",
        "genre": "Pop / Curation",
        "youtubeId": "HgzGwKwLmgM",
        "reason": "불운을 날리는 에너지"
      }
    ]
  }
];
