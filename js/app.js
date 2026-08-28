/**
 * FestaBeats - 메인 애플리케이션 진입점 및 렌더러
 * - 지난 기념일만 음악 청취 가능
 * - YouTube 직접 링크 연동 지원
 */

import { HOLIDAYS_DATA, CATEGORIES, CONTINENTS, MOODS } from './data/holidays.js';
import { Storage } from './utils/storage.js';
import { Effects } from './utils/effects.js';
import { DateUtils } from './utils/dateUtils.js';
import { Player } from './components/player.js';
import { CalendarComponent } from './components/calendar.js';
import { MoodMatcherComponent } from './components/moodMatcher.js';
import { CustomHolidayModal } from './components/customModal.js';

class App {
  constructor() {
    this.allHolidays = [];
    this.filteredHolidays = [];
    this.activeCategory = 'all';
    this.activeMonth = 'all';
    this.searchQuery = '';
    this.onlyFavorites = false;
    this.onlyPast = false; // 지난 기념일만 보기 토글
    this.currentViewMode = 'calendar'; // 'calendar' | 'list'
    this.spotlightHoliday = null;

    this.init();
  }

  init() {
    this.loadHolidays();
    this.initComponents();
    this.initCategoryFilters();
    this.initMonthFilters();
    this.initSearch();
    this.initNavigation();
    this.initSpotlight();
    this.renderCards();
    this.updateFavoriteBadge();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  loadHolidays() {
    const customList = Storage.getCustomHolidays();
    this.allHolidays = [...customList, ...HOLIDAYS_DATA];
    this.applyFilters();
  }

  initComponents() {
    // 캘린더 컴포넌트 초기화
    this.calendar = new CalendarComponent('calendar-container', (holiday, autoPlay) => {
      this.openHolidayDetail(holiday);
      if (autoPlay && holiday.songs.length > 0) {
        Player.loadPlaylist(holiday.songs, 0, holiday);
      }
    });
    this.calendar.setHolidays(this.allHolidays);

    // 무드 매처 초기화
    this.moodMatcher = new MoodMatcherComponent(this.allHolidays, (holiday, autoPlay) => {
      this.openHolidayDetail(holiday);
      if (autoPlay && holiday.songs.length > 0) {
        Player.loadPlaylist(holiday.songs, 0, holiday);
      }
    });

    // 커스텀 등록 모달 초기화
    this.customModal = new CustomHolidayModal((newHoliday) => {
      this.loadHolidays();
      this.calendar.setHolidays(this.allHolidays);
      this.renderCards();
      this.openHolidayDetail(newHoliday);
    });
  }

  initSpotlight() {
    const today = new Date();
    const curMonth = today.getMonth() + 1;
    const curDay = today.getDate();

    // 오늘 날짜의 기념일 우선 탐색
    let match = this.allHolidays.find(h => h.month === curMonth && h.day === curDay);

    // 없으면 오늘 이전의 해금된(지난) 기념일 중 선택
    if (!match) {
      const unlockedHolidays = this.allHolidays.filter(h => DateUtils.isUnlocked(h.month, h.day));
      match = unlockedHolidays.find(h => h.isQuirky && h.month === curMonth) ||
              unlockedHolidays[unlockedHolidays.length - 1] ||
              this.allHolidays[0];
    }

    this.spotlightHoliday = match;
    this.renderSpotlight();
  }

  renderSpotlight() {
    const h = this.spotlightHoliday;
    if (!h) return;

    const isUnlocked = DateUtils.isUnlocked(h.month, h.day);
    const daysUntil = DateUtils.getDaysUntil(h.month, h.day);

    const coverImg = document.getElementById('spotlight-cover-img');
    const flag = document.getElementById('spotlight-flag');
    const dateBadge = document.getElementById('spotlight-date-badge');
    const categoryTag = document.getElementById('spotlight-category-tag');
    const country = document.getElementById('spotlight-country');
    const title = document.getElementById('spotlight-title');
    const desc = document.getElementById('spotlight-desc');
    const songTitle = document.getElementById('spotlight-song-title');
    const songArtist = document.getElementById('spotlight-song-artist');
    const playBtn = document.getElementById('spotlight-play-btn');
    const detailBtn = document.getElementById('spotlight-detail-btn');
    const ytBtn = document.getElementById('spotlight-yt-btn');

    if (coverImg) coverImg.style.backgroundImage = `url('${h.coverImage}')`;
    if (flag) flag.textContent = h.flag || '🎉';
    if (dateBadge) {
      dateBadge.textContent = `${h.month}월 ${h.day}일 ${isUnlocked ? '✨' : `(🔒 D-${daysUntil})`}`;
    }
    if (categoryTag) {
      categoryTag.textContent = h.isQuirky ? '🤪 이색 & 별난 기념일' : '🌐 글로벌 기념일';
      if (h.isQuirky) {
        categoryTag.className = 'px-3 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30';
      } else {
        categoryTag.className = 'px-3 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30';
      }
    }
    if (country) country.textContent = `${h.country} · ${h.englishName}`;
    if (title) title.textContent = h.name;
    if (desc) desc.textContent = h.description;

    const topSong = h.songs[0];
    if (topSong) {
      if (songTitle) songTitle.textContent = isUnlocked ? topSong.title : '🔒 음원 잠김 (해당 일자 공개)';
      if (songArtist) songArtist.textContent = isUnlocked ? topSong.artist : '지난 기념일만 청취 가능';
      
      if (ytBtn) {
        if (isUnlocked) {
          ytBtn.href = DateUtils.getYouTubeUrl(topSong.youtubeId, topSong.title, topSong.artist);
          ytBtn.classList.remove('hidden');
        } else {
          ytBtn.classList.add('hidden');
        }
      }
    }

    if (playBtn) {
      playBtn.onclick = () => {
        if (!isUnlocked) {
          Effects.showToast(`🔒 <strong>${h.name}</strong>은(는) 아직 지나지 않은 기념일입니다!<br>오늘 이전의 지난 기념일 음악만 청취하실 수 있습니다. (D-${daysUntil}일 후 공개)`, 'warning');
          return;
        }
        Player.loadPlaylist(h.songs, 0, h);
        Effects.triggerConfetti();
      };
    }

    if (detailBtn) {
      detailBtn.onclick = () => {
        this.openHolidayDetail(h);
      };
    }
  }

  initCategoryFilters() {
    const container = document.getElementById('category-filters-container');
    if (!container) return;

    let html = '';
    Object.values(CATEGORIES).forEach(cat => {
      const isActive = this.activeCategory === cat.id;
      const activeClass = isActive 
        ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30 font-bold border-purple-400' 
        : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 font-medium border-white/5';

      html += `
        <button 
          data-category="${cat.id}" 
          class="category-filter-btn px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition whitespace-nowrap border ${activeClass}"
        >
          <span>${cat.icon}</span>
          <span>${cat.label}</span>
        </button>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.category-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeCategory = btn.getAttribute('data-category');
        this.initCategoryFilters();
        this.applyFilters();
        this.renderCards();
        if (this.calendar) {
          this.calendar.setFilter(this.activeCategory, this.activeCategory === 'quirky', this.onlyPast);
        }
      });
    });
  }

  initMonthFilters() {
    const buttons = document.querySelectorAll('.month-filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => {
          b.classList.remove('bg-purple-600', 'text-white', 'shadow-md', 'shadow-purple-600/30', 'font-bold');
          b.classList.add('text-slate-400', 'hover:text-white', 'hover:bg-slate-800');
        });
        btn.classList.add('bg-purple-600', 'text-white', 'shadow-md', 'shadow-purple-600/30', 'font-bold');
        btn.classList.remove('text-slate-400', 'hover:text-white', 'hover:bg-slate-800');

        const m = btn.getAttribute('data-month');
        this.activeMonth = m === 'all' ? 'all' : parseInt(m, 10);
        this.applyFilters();
        this.renderCards();
      });
    });
  }

  initSearch() {
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear-btn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        if (clearBtn) {
          clearBtn.classList.toggle('hidden', this.searchQuery.length === 0);
        }
        this.applyFilters();
        this.renderCards();

        if (this.searchQuery.length > 0 && this.currentViewMode !== 'list') {
          this.switchViewMode('list');
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        this.searchQuery = '';
        clearBtn.classList.add('hidden');
        this.applyFilters();
        this.renderCards();
      });
    }
  }

  initNavigation() {
    const calViewBtn = document.getElementById('view-mode-calendar-btn');
    const listViewBtn = document.getElementById('view-mode-list-btn');
    const navRoulette = document.getElementById('nav-roulette-btn');
    const favBtn = document.getElementById('filter-favorites-btn');
    const pastBtn = document.getElementById('filter-past-btn');
    const resetFilterBtn = document.getElementById('reset-filter-btn');

    if (calViewBtn) {
      calViewBtn.addEventListener('click', () => this.switchViewMode('calendar'));
    }

    if (listViewBtn) {
      listViewBtn.addEventListener('click', () => this.switchViewMode('list'));
    }

    if (navRoulette) {
      navRoulette.addEventListener('click', () => this.moodMatcher.openRouletteModal());
    }

    const closeRouletteBtn = document.getElementById('close-roulette-modal-btn');
    if (closeRouletteBtn) {
      closeRouletteBtn.addEventListener('click', () => this.moodMatcher.closeRouletteModal());
    }

    if (favBtn) {
      favBtn.addEventListener('click', () => {
        this.onlyFavorites = !this.onlyFavorites;
        favBtn.classList.toggle('text-rose-500', this.onlyFavorites);
        favBtn.classList.toggle('bg-rose-950/40', this.onlyFavorites);
        favBtn.classList.toggle('border-rose-500/30', this.onlyFavorites);
        this.applyFilters();
        this.renderCards();
        this.switchViewMode('list');
        Effects.showToast(this.onlyFavorites ? '💖 즐겨찾기한 기념일만 표시합니다.' : '🌟 전체 기념일을 표시합니다.', 'heart');
      });
    }

    if (pastBtn) {
      pastBtn.addEventListener('click', () => {
        this.onlyPast = !this.onlyPast;
        pastBtn.classList.toggle('text-amber-300', this.onlyPast);
        pastBtn.classList.toggle('bg-amber-950/50', this.onlyPast);
        pastBtn.classList.toggle('border-amber-500/40', this.onlyPast);
        this.applyFilters();
        this.renderCards();
        if (this.calendar) {
          this.calendar.setFilter(this.activeCategory, this.activeCategory === 'quirky', this.onlyPast);
        }
        Effects.showToast(this.onlyPast ? '⏳ 오늘 이전의 지난 기념일만 필터링합니다.' : '🌐 전체 기념일을 표시합니다.', 'info');
      });
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        this.activeCategory = 'all';
        this.activeMonth = 'all';
        this.searchQuery = '';
        this.onlyFavorites = false;
        this.onlyPast = false;
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = '';
        if (pastBtn) {
          pastBtn.classList.remove('text-amber-300', 'bg-amber-950/50', 'border-amber-500/40');
        }
        this.initCategoryFilters();
        this.applyFilters();
        this.renderCards();
        if (this.calendar) this.calendar.setFilter('all', false, false);
      });
    }

    // 상세 모달 닫기
    const closeDetailBtn = document.getElementById('close-detail-modal-btn');
    const detailModal = document.getElementById('holiday-detail-modal');
    if (closeDetailBtn && detailModal) {
      closeDetailBtn.addEventListener('click', () => {
        detailModal.classList.add('hidden');
        detailModal.classList.remove('flex');
      });
    }
  }

  switchViewMode(mode) {
    this.currentViewMode = mode;
    const calSection = document.getElementById('calendar-view-section');
    const listSection = document.getElementById('card-list-view-section');
    const calBtn = document.getElementById('view-mode-calendar-btn');
    const listBtn = document.getElementById('view-mode-list-btn');

    if (mode === 'calendar') {
      if (calSection) calSection.classList.remove('hidden');
      if (listSection) listSection.classList.add('hidden');

      if (calBtn) {
        calBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-purple-600 shadow-md shadow-purple-600/30 transition flex items-center gap-1.5';
      }
      if (listBtn) {
        listBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition flex items-center gap-1.5';
      }
    } else {
      if (calSection) calSection.classList.add('hidden');
      if (listSection) listSection.classList.remove('hidden');

      if (listBtn) {
        listBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-purple-600 shadow-md shadow-purple-600/30 transition flex items-center gap-1.5';
      }
      if (calBtn) {
        calBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition flex items-center gap-1.5';
      }
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  applyFilters() {
    const favorites = Storage.getFavorites();

    this.filteredHolidays = this.allHolidays.filter(h => {
      // 지난 기념일만 필터
      if (this.onlyPast && !DateUtils.isUnlocked(h.month, h.day)) {
        return false;
      }

      // 카테고리 필터
      if (this.activeCategory === 'quirky') {
        if (!h.isQuirky) return false;
      } else if (this.activeCategory !== 'all' && h.category !== this.activeCategory) {
        return false;
      }

      // 월 필터
      if (this.activeMonth !== 'all' && h.month !== this.activeMonth) {
        return false;
      }

      // 즐겨찾기 필터
      if (this.onlyFavorites && !favorites.includes(h.id)) {
        return false;
      }

      // 검색어 필터
      if (this.searchQuery) {
        const query = this.searchQuery;
        const inName = h.name.toLowerCase().includes(query);
        const inEng = h.englishName.toLowerCase().includes(query);
        const inCountry = h.country.toLowerCase().includes(query);
        const inSongs = h.songs.some(s => 
          s.title.toLowerCase().includes(query) || 
          s.artist.toLowerCase().includes(query) ||
          (s.genre && s.genre.toLowerCase().includes(query))
        );
        if (!inName && !inEng && !inCountry && !inSongs) {
          return false;
        }
      }

      return true;
    });
  }

  renderCards() {
    const grid = document.getElementById('holidays-grid');
    const emptyState = document.getElementById('empty-state');
    const countBadge = document.getElementById('results-count');

    if (!grid) return;

    if (countBadge) {
      countBadge.textContent = `${this.filteredHolidays.length}개`;
    }

    if (this.filteredHolidays.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    let html = '';
    this.filteredHolidays.forEach(h => {
      const isFav = Storage.isFavorite(h.id);
      const categoryObj = Object.values(CATEGORIES).find(c => c.id === h.category) || { icon: '🎉', label: '기념일' };
      const isUnlocked = DateUtils.isUnlocked(h.month, h.day);
      const daysUntil = DateUtils.getDaysUntil(h.month, h.day);

      html += `
        <div class="holiday-card glass-card glass-card-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col group relative ${!isUnlocked ? 'opacity-75 hover:opacity-100' : ''}" data-id="${h.id}">
          <div class="relative h-44 bg-cover bg-center overflow-hidden" style="background-image: url('${h.coverImage}');">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
            
            <div class="absolute top-3 left-3 flex items-center gap-1.5">
              <span class="text-2xl drop-shadow-md">${h.flag}</span>
              <span class="px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-lg text-xs font-bold text-white border border-white/10">
                ${h.month}월 ${h.day}일
              </span>
              ${h.isQuirky ? `<span class="px-2 py-0.5 bg-amber-500/80 text-white rounded-lg text-[10px] font-extrabold shadow-sm">🤪 이색</span>` : ''}
              ${!isUnlocked ? `<span class="px-2 py-0.5 bg-slate-900/90 text-amber-300 rounded-lg text-[10px] font-bold border border-amber-500/30">🔒 D-${daysUntil}</span>` : ''}
            </div>

            <button class="favorite-toggle-btn absolute top-3 right-3 w-8 h-8 rounded-xl bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-rose-500 border border-white/10 transition" data-id="${h.id}">
              <i data-lucide="heart" class="w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}"></i>
            </button>

            <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
              <span class="text-xs text-purple-300 font-semibold flex items-center gap-1">
                <span>${categoryObj.icon}</span> ${categoryObj.label}
              </span>
              <span class="text-[11px] text-slate-400">${h.country}</span>
            </div>
          </div>

          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <div class="flex items-center justify-between mb-0.5">
                <h4 class="text-base font-bold text-white group-hover:text-purple-300 transition line-clamp-1">${h.name}</h4>
              </div>
              <p class="text-[11px] text-slate-400 font-medium mb-1.5">${h.englishName}</p>
              <p class="text-xs text-slate-300 leading-relaxed line-clamp-2">${h.description}</p>
            </div>

            <!-- 추천 음악 미니 리스트 & 유튜브 링크 -->
            <div class="space-y-1.5 pt-1.5 border-t border-white/5">
              <div class="text-[10px] font-bold text-slate-400 flex items-center justify-between">
                <span>추천 곡 (${h.songs.length}곡)</span>
                <span class="text-[10px] ${isUnlocked ? 'text-purple-400' : 'text-amber-400'}">
                  ${isUnlocked ? '클릭 시 재생' : `🔒 D-${daysUntil}일 후 해금`}
                </span>
              </div>
              
              <div class="space-y-1">
                ${h.songs.slice(0, 2).map((song, idx) => {
                  const songYt = DateUtils.getYouTubeUrl(song.youtubeId, song.title, song.artist);
                  return `
                    <div class="flex items-center gap-1.5">
                      <button 
                        class="song-play-item flex-1 flex items-center justify-between p-1.5 rounded-xl ${isUnlocked ? 'bg-slate-800/40 hover:bg-purple-900/40' : 'bg-slate-800/20 opacity-70'} text-left transition group/song border border-transparent hover:border-purple-500/20" 
                        data-holiday-id="${h.id}" 
                        data-song-idx="${idx}"
                        data-unlocked="${isUnlocked}"
                      >
                        <div class="flex items-center gap-2 overflow-hidden">
                          <div class="w-5 h-5 rounded-lg ${isUnlocked ? 'bg-purple-600/30 text-purple-300 group-hover/song:bg-purple-600 group-hover/song:text-white' : 'bg-slate-800 text-slate-500'} flex items-center justify-center flex-shrink-0 transition">
                            <i data-lucide="${isUnlocked ? 'play' : 'lock'}" class="w-2.5 h-2.5 fill-current"></i>
                          </div>
                          <div class="overflow-hidden">
                            <div class="text-xs font-semibold text-slate-200 truncate group-hover/song:text-white">${song.title}</div>
                            <div class="text-[10px] text-slate-400 truncate">${song.artist}</div>
                          </div>
                        </div>
                      </button>

                      ${isUnlocked ? `
                        <a 
                          href="${songYt}" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          class="w-7 h-7 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white flex items-center justify-center flex-shrink-0 transition border border-red-500/20"
                          title="YouTube에서 열기"
                        >
                          <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </a>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="flex items-center gap-2 pt-1">
              <button class="card-detail-btn flex-1 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-white/5 transition flex items-center justify-center gap-1" data-id="${h.id}">
                <i data-lucide="info" class="w-3.5 h-3.5"></i> 상세 유래 & 전곡
              </button>
              ${isUnlocked ? `
                <button class="card-play-all-btn px-2.5 py-1.5 rounded-xl bg-purple-600/30 hover:bg-purple-600 text-purple-300 hover:text-white text-xs font-semibold border border-purple-500/30 transition flex items-center gap-1" data-id="${h.id}" title="전곡 재생">
                  <i data-lucide="play-circle" class="w-3.5 h-3.5"></i> 전체
                </button>
              ` : `
                <span class="px-2.5 py-1.5 rounded-xl bg-slate-800 text-amber-300/80 text-[10px] font-bold border border-white/5 flex items-center gap-1">
                  <i data-lucide="lock" class="w-3 h-3"></i> D-${daysUntil}
                </span>
              `}
            </div>
          </div>
        </div>
      `;
    });

    grid.innerHTML = html;
    this.bindCardEvents();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindCardEvents() {
    document.querySelectorAll('.favorite-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const isAdded = Storage.toggleFavorite(id);
        const icon = btn.querySelector('svg') || btn.querySelector('i');
        
        if (isAdded) {
          icon.classList.add('fill-rose-500', 'text-rose-500');
          Effects.showToast('💖 즐겨찾기에 추가되었습니다!', 'heart');
        } else {
          icon.classList.remove('fill-rose-500', 'text-rose-500');
          Effects.showToast('🤍 즐겨찾기에서 제거되었습니다.', 'info');
        }

        this.updateFavoriteBadge();
        if (this.onlyFavorites) {
          this.applyFilters();
          this.renderCards();
        }
      });
    });

    document.querySelectorAll('.song-play-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isUnlocked = btn.getAttribute('data-unlocked') === 'true';
        const holidayId = btn.getAttribute('data-holiday-id');
        const songIdx = parseInt(btn.getAttribute('data-song-idx'), 10);
        const holiday = this.allHolidays.find(h => h.id === holidayId);

        if (!isUnlocked) {
          const diff = DateUtils.getDaysUntil(holiday.month, holiday.day);
          Effects.showToast(`🔒 <strong>${holiday.name}</strong>은(는) 아직 지나지 않은 기념일입니다!<br>오늘 이전의 지난 기념일 음악만 청취하실 수 있습니다. (D-${diff}일 후 해금)`, 'warning');
          return;
        }

        if (holiday && holiday.songs[songIdx]) {
          Player.loadPlaylist(holiday.songs, songIdx, holiday);
        }
      });
    });

    document.querySelectorAll('.card-play-all-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const holiday = this.allHolidays.find(h => h.id === id);
        if (holiday && holiday.songs.length > 0) {
          if (!DateUtils.isUnlocked(holiday.month, holiday.day)) {
            const diff = DateUtils.getDaysUntil(holiday.month, holiday.day);
            Effects.showToast(`🔒 <strong>${holiday.name}</strong>은 아직 오지 않은 기념일입니다. (D-${diff})`, 'warning');
            return;
          }
          Player.loadPlaylist(holiday.songs, 0, holiday);
          Effects.triggerConfetti();
        }
      });
    });

    document.querySelectorAll('.card-detail-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const holiday = this.allHolidays.find(h => h.id === id);
        if (holiday) {
          this.openHolidayDetail(holiday);
        }
      });
    });
  }

  openHolidayDetail(holiday) {
    const modal = document.getElementById('holiday-detail-modal');
    if (!modal) return;

    const isUnlocked = DateUtils.isUnlocked(holiday.month, holiday.day);
    const daysUntil = DateUtils.getDaysUntil(holiday.month, holiday.day);

    const banner = document.getElementById('detail-modal-banner');
    const flag = document.getElementById('detail-modal-flag');
    const country = document.getElementById('detail-modal-country');
    const date = document.getElementById('detail-modal-date');
    const title = document.getElementById('detail-modal-title');
    const eng = document.getElementById('detail-modal-eng');
    const story = document.getElementById('detail-modal-story');
    const songsContainer = document.getElementById('detail-modal-songs');
    const playAllBtn = document.getElementById('detail-play-all-btn');

    if (banner) banner.style.backgroundImage = `url('${holiday.coverImage}')`;
    if (flag) flag.textContent = holiday.flag || '🎉';
    if (country) country.textContent = holiday.country;
    if (date) {
      date.innerHTML = `${holiday.month}월 ${holiday.day}일 ${isUnlocked ? '<span class="text-emerald-400 font-bold ml-1">✨ 지난 기념일</span>' : `<span class="text-amber-400 font-bold ml-1">🔒 D-${daysUntil}일 후 공개</span>`}`;
    }
    if (title) title.textContent = holiday.name;
    if (eng) eng.textContent = holiday.englishName;
    if (story) story.innerHTML = `${holiday.description}<br><br><span class="text-purple-300 font-semibold">📖 기념일 유래 & 꿀잼 스토리:</span> ${holiday.story || '세계 곳곳에서 사랑받는 특별한 기념일입니다.'}`;

    if (songsContainer) {
      songsContainer.innerHTML = holiday.songs.map((s, idx) => {
        const songYt = DateUtils.getYouTubeUrl(s.youtubeId, s.title, s.artist);

        return `
          <div class="p-3 rounded-2xl ${isUnlocked ? 'bg-slate-800/80 hover:bg-purple-950/40' : 'bg-slate-900/60 opacity-80'} border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition group">
            <div class="flex items-center gap-3 overflow-hidden">
              <button 
                class="detail-song-play-btn w-8 h-8 rounded-xl ${isUnlocked ? 'bg-purple-600/30 group-hover:bg-purple-600 text-purple-300 group-hover:text-white' : 'bg-slate-800 text-slate-500'} flex items-center justify-center flex-shrink-0 transition" 
                data-idx="${idx}"
                data-unlocked="${isUnlocked}"
              >
                <i data-lucide="${isUnlocked ? 'play' : 'lock'}" class="w-3.5 h-3.5 fill-current"></i>
              </button>
              <div class="overflow-hidden">
                <div class="text-xs font-bold text-white truncate">${s.title}</div>
                <div class="text-[10px] text-slate-400 truncate">${s.artist} · <span class="text-purple-300">${s.genre}</span></div>
                <div class="text-[10px] text-slate-300 mt-0.5 italic line-clamp-1">💬 ${s.reason || ''}</div>
              </div>
            </div>

            <!-- YouTube 직접 링크 버튼 & Track 뱃지 -->
            <div class="flex items-center gap-2 justify-end">
              ${isUnlocked ? `
                <a 
                  href="${songYt}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="px-2.5 py-1 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white text-xs font-bold transition flex items-center gap-1.5 border border-red-500/30"
                  title="YouTube에서 직접 보기"
                >
                  <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  YouTube
                </a>
              ` : `
                <span class="text-[10px] text-amber-400/90 font-medium">🔒 D-${daysUntil}일 후 공개</span>
              `}
              <span class="text-[10px] font-mono text-slate-500">Track 0${idx + 1}</span>
            </div>
          </div>
        `;
      }).join('');

      songsContainer.querySelectorAll('.detail-song-play-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!isUnlocked) {
            Effects.showToast(`🔒 아직 지나지 않은 기념일입니다. 지난 기념일 음악만 청취하실 수 있습니다. (D-${daysUntil})`, 'warning');
            return;
          }
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          Player.loadPlaylist(holiday.songs, idx, holiday);
        });
      });
    }

    if (playAllBtn) {
      if (isUnlocked) {
        playAllBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        playAllBtn.innerHTML = `<i data-lucide="play" class="w-4 h-4 fill-current"></i> 전곡 연속 재생`;
        playAllBtn.onclick = () => {
          Player.loadPlaylist(holiday.songs, 0, holiday);
          Effects.triggerConfetti();
        };
      } else {
        playAllBtn.classList.add('opacity-50', 'cursor-not-allowed');
        playAllBtn.innerHTML = `<i data-lucide="lock" class="w-4 h-4"></i> 다가올 기념일 (D-${daysUntil}일 후 공개)`;
        playAllBtn.onclick = () => {
          Effects.showToast(`🔒 <strong>${holiday.name}</strong>은(는) 아직 지나지 않은 기념일입니다!<br>오늘 이전의 지난 기념일 음악만 청취하실 수 있습니다. (D-${daysUntil})`, 'warning');
        };
      }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  updateFavoriteBadge() {
    const badge = document.getElementById('fav-count-badge');
    if (!badge) return;

    const count = Storage.getFavorites().length;
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

// 앱 실행
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
