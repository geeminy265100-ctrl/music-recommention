# FestaBeats (페스타비츠) 🎵

> **세계 모든 이색 기념일과 명절을 음악과 함께 즐기는 인터랙티브 365일 뮤직 캘린더**

![FestaBeats Preview](https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80)

---

## ✨ 주요 기능 (Key Features)

1. **365일 전 세계 이색 기념일 100% 매칭 캘린더**:
   - 1월부터 12월까지 매일매일의 특별하고 유쾌한 이색 기념일 및 전통 명절 완벽 수록
   - 월별 퀵 점프(1월~12월), 인터랙티브 달력 그리드 및 상세 큐레이션 사이드바

2. **YouTube 공식 음원 다이렉트 연동**:
   - 기념일 테마에 맞춘 추천곡 및 유튜브 공식 영상/뮤직비디오 원클릭 이동
   - YouTube Music 스트리밍 다이렉트 링크 지원

3. **지난 기념일 전용 청취 정책**:
   - 오늘 이전의 **지나간 기념일 음악만 청취 가능**하며, 미래의 기념일은 `🔒 D-Day` 카운트다운 적용 후 당일 자동 해금

4. **감정/무드 룰렛 & 나만의 기념일 등록**:
   - 오늘 내 기분(신나는, 로맨틱, 힐링, 감성, 칠링 등)에 맞는 기념일과 음악 랜덤 추천
   - 나만의 소중한 기념일과 추천곡을 LocalStorage에 등록 및 북마크 관리

---

## 🚀 빠른 시작 (Getting Started)

별도의 복잡한 설치 없이 브라우저에서 바로 실행할 수 있습니다:

```bash
# 저장소 복제
git clone https://github.com/<YOUR_USERNAME>/<YOUR_REPOSITORY>.git
cd global-holiday-music

# 로컬 웹 서버 실행 (Python 내장 서버)
python -m http.server 8080
# 또는 Windows:
py -m http.server 8080
```

브라우저에서 **`http://localhost:8080`** 접속!

---

## 📁 프로젝트 구조 (Project Structure)

```
global-holiday-music/
├── index.html              # 메인 웹 페이지 (Tailwind CSS, Lucide Icons)
├── css/
│   └── styles.css          # 글래스모피즘, 바이닐 애니메이션, 커스텀 스타일
├── js/
│   ├── app.js              # 메인 애플리케이션 진입점 및 컨트롤러
│   ├── components/
│   │   ├── calendar.js     # 대형 인터랙티브 캘린더 컴포넌트
│   │   ├── player.js       # YouTube Iframe 플레이어 및 미니 플레이어
│   │   ├── moodMatcher.js  # 무드 매처 & 랜덤 룰렛
│   │   └── customModal.js  # 나만의 기념일 등록 모달
│   ├── data/
│   │   └── holidays.js     # 365일 전 세계 이색 기념일 및 추천곡 DB
│   └── utils/
│       ├── dateUtils.js    # 날짜 판별, D-Day, 유튜브 링크 생성 유틸
│       ├── storage.js      # LocalStorage 관리 (북마크, 커스텀 기념일)
│       └── effects.js      # 콘페티 폭죽 및 토스트 알림
└── README.md
```

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend**: HTML5, Vanilla JavaScript (ES Modules), Tailwind CSS
- **Audio & Media**: YouTube Iframe Player API, YouTube Data Search
- **Icons & Effects**: Lucide Icons, Canvas Confetti
- **Storage**: Browser LocalStorage
