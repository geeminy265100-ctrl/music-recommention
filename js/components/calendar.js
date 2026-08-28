/**
 * FestaBeats - 대형 인터랙티브 캘린더 컴포넌트
 * - 지난 기념일만 음악 청취 가능 (미래 기념일 잠금)
 * - 유튜브 직접 링크 연동 탑재
 */

import { CATEGORIES } from '../data/holidays.js';
import { Player } from './player.js';
import { Effects } from '../utils/effects.js';
import { DateUtils } from '../utils/dateUtils.js';

export class CalendarComponent {
  constructor(containerId, onSelectHolidayCallback) {
    this.container = document.getElementById(containerId);
    this.onSelectHoliday = onSelectHolidayCallback;
    
    const now = new Date();
    this.currentMonth = now.getMonth() + 1; // 1 ~ 12
    this.currentYear = now.getFullYear();
    this.selectedDay = now.getDate();
    this.holidaysMap = {}; // 'M-D' -> list of holidays
    this.filterCategory = 'all';
    this.onlyQuirky = false;
    this.onlyPast = false; // 지난 기념일만 필터링
  }

  setHolidays(holidays) {
    this.holidays = holidays;
    this.buildHolidaysMap();
    this.render();
  }

  setFilter(category, onlyQuirky = false, onlyPast = false) {
    this.filterCategory = category;
    this.onlyQuirky = onlyQuirky;
    this.onlyPast = onlyPast;
    this.buildHolidaysMap();
    this.render();
  }

  buildHolidaysMap() {
    this.holidaysMap = {};
    if (!this.holidays) return;

    this.holidays.forEach(h => {
      if (this.filterCategory !== 'all' && h.category !== this.filterCategory) {
        return;
      }
      if (this.onlyQuirky && !h.isQuirky) {
        return;
      }
      if (this.onlyPast && !DateUtils.isUnlocked(h.month, h.day)) {
        return;
      }

      const key = `${h.month}-${h.day}`;
      if (!this.holidaysMap[key]) {
        this.holidaysMap[key] = [];
      }
      this.holidaysMap[key].push(h);
    });
  }

  render() {
    if (!this.container) return;

    const daysInMonth = new Date(this.currentYear, this.currentMonth, 0).getDate();
    const firstDayIndex = new Date(this.currentYear, this.currentMonth - 1, 1).getDay();
    const today = new Date();
    const isThisMonth = today.getFullYear() === this.currentYear && today.getMonth() + 1 === this.currentMonth;

    // 현재 선택된 날짜의 기념일 정보 가져오기
    const selectedKey = `${this.currentMonth}-${this.selectedDay}`;
    const selectedHolidays = this.holidaysMap[selectedKey] || [];
    const isSelectedUnlocked = DateUtils.isUnlocked(this.currentMonth, this.selectedDay);
    const selectedDaysUntil = DateUtils.getDaysUntil(this.currentMonth, this.selectedDay);

    let html = `
      <div class="space-y-6">
        <!-- 캘린더 상단 툴바 -->
        <div class="glass-card p-4 sm:p-6 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <!-- 월 네비게이션 & 빠른 월 선택 -->
          <div class="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div class="flex items-center gap-1.5 bg-slate-800/90 p-1.5 rounded-2xl border border-white/5 shadow-inner">
              <button id="cal-prev-btn" class="w-9 h-9 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-purple-600/30 transition" title="이전 달">
                <i data-lucide="chevron-left" class="w-5 h-5"></i>
              </button>
              <span class="px-3 sm:px-4 py-1 font-outfit text-lg sm:text-xl font-extrabold text-white min-w-[120px] text-center tracking-tight">
                ${this.currentYear}년 ${this.currentMonth}월
              </span>
              <button id="cal-next-btn" class="w-9 h-9 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-purple-600/30 transition" title="다음 달">
                <i data-lucide="chevron-right" class="w-5 h-5"></i>
              </button>
            </div>

            <div class="flex items-center gap-2">
              <button id="cal-today-jump-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold text-pink-300 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 transition flex items-center gap-1.5 shadow-sm">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i> 오늘
              </button>

              <button id="cal-past-only-toggle" class="px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${this.onlyPast ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-md shadow-amber-500/30' : 'bg-slate-800 text-slate-300 hover:text-white border-white/5'}">
                <i data-lucide="unlock" class="w-3.5 h-3.5"></i> ${this.onlyPast ? '지난 기념일만 보는 중' : '지난 기념일만'}
              </button>
            </div>
          </div>

          <!-- 월 바로가기 퀵 버튼 (1월 ~ 12월) -->
          <div class="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            ${[1,2,3,4,5,6,7,8,9,10,11,12].map(m => {
              const isPastMonth = m <= (today.getMonth() + 1);
              return `
                <button 
                  class="cal-month-quick-btn px-2.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-1 ${this.currentMonth === m ? 'bg-purple-600 text-white shadow-md shadow-purple-600/40 ring-1 ring-purple-400' : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700'}"
                  data-m="${m}"
                >
                  ${m}월
                  ${!isPastMonth ? '<span class="text-[9px] opacity-70">🔒</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 캘린더 메인: [7열 달력 그리드] + [선택 날짜 상세 사이드바] -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <!-- 달력 그리드 (8 컬럼) -->
          <div class="lg:col-span-8 glass-card p-3 sm:p-6 rounded-3xl border border-white/10 shadow-2xl">
            <!-- 안내 뱃지 -->
            <div class="flex items-center justify-between pb-3 mb-2 border-b border-white/5 text-xs text-slate-400">
              <div class="flex items-center gap-3">
                <span class="flex items-center gap-1 text-emerald-400 font-bold">
                  <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span> 지난 기념일 (재생 & 유튜브 가능)
                </span>
                <span class="flex items-center gap-1 text-amber-400/80 font-medium">
                  <span>🔒</span> 다가올 기념일 (D-Day 공개)
                </span>
              </div>
            </div>

            <!-- 요일 헤더 -->
            <div class="grid grid-cols-7 gap-1 sm:gap-2 text-center text-xs font-extrabold pb-3 mb-1 uppercase tracking-wider">
              <span class="text-rose-400">SUN</span>
              <span class="text-slate-400">MON</span>
              <span class="text-slate-400">TUE</span>
              <span class="text-slate-400">WED</span>
              <span class="text-slate-400">THU</span>
              <span class="text-slate-400">FRI</span>
              <span class="text-sky-400">SAT</span>
            </div>

            <!-- 날짜 셀 그리드 -->
            <div class="grid grid-cols-7 gap-1 sm:gap-2">
    `;

    // 1일 이전의 빈 날짜 셀
    for (let i = 0; i < firstDayIndex; i++) {
      html += `<div class="min-h-[90px] sm:min-h-[115px] rounded-2xl bg-slate-900/20 border border-white/[0.02] opacity-20"></div>`;
    }

    // 1일부터 말일까지 셀 렌더링
    for (let day = 1; day <= daysInMonth; day++) {
      const key = `${this.currentMonth}-${day}`;
      const dayHolidays = this.holidaysMap[key] || [];
      const hasHoliday = dayHolidays.length > 0;
      const isToday = isThisMonth && today.getDate() === day;
      const isSelected = this.selectedDay === day;
      const isUnlocked = DateUtils.isUnlocked(this.currentMonth, day);
      const daysUntil = DateUtils.getDaysUntil(this.currentMonth, day);

      const dateObj = new Date(this.currentYear, this.currentMonth - 1, day);
      const isSun = dateObj.getDay() === 0;
      const isSat = dateObj.getDay() === 6;

      let dateNumColor = 'text-slate-300';
      if (isSun) dateNumColor = 'text-rose-400';
      if (isSat) dateNumColor = 'text-sky-400';

      let cellBorder = 'border-white/5 hover:border-purple-500/40';
      let cellBg = 'bg-slate-900/50 hover:bg-slate-800/60';

      if (hasHoliday) {
        if (isUnlocked) {
          cellBg = 'bg-gradient-to-b from-purple-950/50 via-slate-900/70 to-slate-900/90 border-purple-500/30 hover:border-purple-400/80 shadow-md shadow-purple-950/40';
        } else {
          cellBg = 'bg-slate-900/30 border-white/5 opacity-70 hover:opacity-100 hover:border-amber-500/40';
        }
      }
      if (isToday) {
        cellBorder = 'border-pink-500 ring-2 ring-pink-500/50';
      }
      if (isSelected) {
        cellBg = 'bg-gradient-to-b from-purple-900/90 to-indigo-950 border-purple-400 ring-2 ring-purple-400 shadow-xl shadow-purple-900/50 opacity-100';
      }

      html += `
        <div 
          data-day="${day}" 
          class="calendar-cell min-h-[90px] sm:min-h-[115px] p-1.5 sm:p-2.5 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all duration-200 group relative ${cellBg} ${cellBorder}"
        >
          <!-- 상단 날짜 및 상태 뱃지 -->
          <div class="flex items-center justify-between w-full">
            <span class="text-xs sm:text-sm font-bold font-outfit ${isSelected ? 'text-white' : dateNumColor}">${day}</span>
            <div class="flex items-center gap-1">
              ${isToday ? `<span class="text-[8px] sm:text-[9px] font-extrabold px-1.5 py-0.2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-md shadow-sm">TODAY</span>` : ''}
              ${!isUnlocked ? `<span class="text-[9px] text-amber-400/90 font-mono font-bold flex items-center gap-0.5" title="D-${daysUntil}일 후 공개">🔒 D-${daysUntil}</span>` : ''}
            </div>
          </div>

          <!-- 기념일 태그 -->
          <div class="space-y-1 my-1 w-full overflow-hidden">
            ${dayHolidays.map((h, idx) => {
              let badgeColor = isUnlocked 
                ? 'bg-purple-900/70 text-purple-100 border-purple-500/30' 
                : 'bg-slate-800/80 text-slate-400 border-slate-700/50';

              if (isUnlocked) {
                if (h.category === 'food_fun') badgeColor = 'bg-orange-950/80 text-orange-200 border-orange-500/30';
                else if (h.category === 'pet_nature') badgeColor = 'bg-emerald-950/80 text-emerald-200 border-emerald-500/30';
                else if (h.category === 'love_friend') badgeColor = 'bg-rose-950/80 text-rose-200 border-rose-500/30';
                else if (h.category === 'pop_culture') badgeColor = 'bg-indigo-950/80 text-indigo-200 border-indigo-500/30';
              }

              return `
                <div class="p-1 sm:p-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold border ${badgeColor} leading-tight flex items-center justify-between gap-1 shadow-sm group/badge transition-transform">
                  <span class="line-clamp-2 text-left flex-1">
                    <span class="mr-0.5">${h.flag}</span>${h.name}
                  </span>
                  
                  <!-- 플레이 버튼 (잠김/해금 구분) -->
                  <button 
                    class="quick-cal-play-btn w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center flex-shrink-0 transition shadow ${isUnlocked ? 'bg-purple-600 hover:bg-pink-500 text-white' : 'bg-slate-700 text-amber-300/80 hover:bg-slate-600'}"
                    data-month="${this.currentMonth}"
                    data-day="${day}"
                    data-idx="${idx}"
                    data-unlocked="${isUnlocked}"
                    title="${isUnlocked ? `${h.songs[0].title} 재생` : `🔒 아직 지나지 않은 기념일입니다 (D-${daysUntil})`}"
                  >
                    <i data-lucide="${isUnlocked ? 'play' : 'lock'}" class="w-2.5 h-2.5 fill-current"></i>
                  </button>
                </div>
              `;
            }).join('')}
          </div>

          <!-- 하단 추천 곡 / 잠금 안내 -->
          <div class="flex items-center justify-between text-[9px] sm:text-[10px] text-slate-500 group-hover:text-purple-300 transition truncate">
            ${hasHoliday ? (
              isUnlocked ? `
                <span class="flex items-center gap-1 text-purple-300 truncate">
                  <i data-lucide="music" class="w-2.5 h-2.5 flex-shrink-0"></i> <span class="truncate">${dayHolidays[0].songs[0].title}</span>
                </span>
              ` : `
                <span class="flex items-center gap-1 text-slate-500">
                  <i data-lucide="lock" class="w-2.5 h-2.5 flex-shrink-0"></i> 음원 잠김
                </span>
              `
            ) : '<span></span>'}
          </div>
        </div>
      `;
    }

    html += `
            </div>
          </div>

          <!-- 우측 선택된 날짜 상세 사이드바 (4 컬럼) -->
          <div class="lg:col-span-4 glass-card p-5 sm:p-6 rounded-3xl border border-white/10 shadow-2xl flex flex-col justify-between space-y-4">
            <div>
              <!-- 사이드바 헤더 -->
              <div class="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-2xl ${isSelectedUnlocked ? 'bg-gradient-to-tr from-pink-500 to-purple-600' : 'bg-slate-800 border border-amber-500/30'} flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                    <i data-lucide="${isSelectedUnlocked ? 'sparkles' : 'lock'}" class="w-4 h-4 ${isSelectedUnlocked ? 'text-white' : 'text-amber-400'}"></i>
                  </div>
                  <div>
                    <h4 class="text-base font-bold text-white">${this.currentMonth}월 ${this.selectedDay}일 큐레이션</h4>
                    <p class="text-[11px] ${isSelectedUnlocked ? 'text-purple-300' : 'text-amber-300'}">
                      ${isSelectedUnlocked ? '✨ 지난 기념일 (청취 가능)' : `🔒 다가올 기념일 (D-${selectedDaysUntil}일 후 공개)`}
                    </p>
                  </div>
                </div>
              </div>

              ${selectedHolidays.length > 0 ? `
                <div class="space-y-4">
                  ${selectedHolidays.map(h => {
                    const ytUrl = DateUtils.getYouTubeUrl(h.songs[0].youtubeId, h.songs[0].title, h.songs[0].artist);

                    return `
                      <div class="p-4 rounded-2xl bg-slate-800/70 border border-white/10 space-y-3 shadow-inner">
                        <div class="flex items-start justify-between gap-2">
                          <div>
                            <div class="flex items-center gap-1.5 mb-1">
                              <span class="text-2xl">${h.flag}</span>
                              <span class="text-xs px-2 py-0.5 rounded-full ${h.isQuirky ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'} font-bold">
                                ${h.isQuirky ? '🤪 이색 기념일' : '🌐 기념일'}
                              </span>
                              <span class="text-xs text-slate-400">${h.country}</span>
                            </div>
                            <h5 class="text-lg font-black text-white leading-tight">${h.name}</h5>
                            <p class="text-xs text-purple-300 font-medium">${h.englishName}</p>
                          </div>
                        </div>

                        <p class="text-xs text-slate-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">${h.description}</p>

                        <!-- 추천 음악 및 유튜브 링크 목록 -->
                        <div class="space-y-2 pt-1">
                          <div class="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                            <span>🎧 추천 곡 (${h.songs.length}곡)</span>
                            ${isSelectedUnlocked ? `
                              <button class="cal-panel-play-all text-[11px] font-bold text-pink-400 hover:text-pink-300 flex items-center gap-1" data-id="${h.id}">
                                <i data-lucide="play-circle" class="w-3.5 h-3.5"></i> 전곡 재생
                              </button>
                            ` : `
                              <span class="text-[10px] text-amber-400/90 font-medium flex items-center gap-1">
                                <i data-lucide="lock" class="w-3 h-3"></i> 지난 기념일만 청취 가능
                              </span>
                            `}
                          </div>

                          <!-- 곡 리스트 & 유튜브 바로가기 링크 버튼 -->
                          <div class="space-y-2">
                            ${h.songs.map((song, sIdx) => {
                              const songYtUrl = DateUtils.getYouTubeUrl(song.youtubeId, song.title, song.artist);

                              return `
                                <div class="p-2.5 rounded-xl ${isSelectedUnlocked ? 'bg-slate-900/90 border-white/5' : 'bg-slate-900/50 border-amber-500/10 opacity-80'} border flex flex-col gap-2 transition">
                                  <div class="flex items-center justify-between gap-2 overflow-hidden">
                                    <div class="flex items-center gap-2.5 overflow-hidden">
                                      <div class="w-7 h-7 rounded-lg ${isSelectedUnlocked ? 'bg-purple-600/30 text-purple-300' : 'bg-slate-800 text-slate-500'} flex items-center justify-center flex-shrink-0">
                                        <i data-lucide="${isSelectedUnlocked ? 'music' : 'lock'}" class="w-3.5 h-3.5"></i>
                                      </div>
                                      <div class="overflow-hidden">
                                        <div class="text-xs font-bold text-white truncate">${song.title}</div>
                                        <div class="text-[10px] text-slate-400 truncate">${song.artist} · <span class="text-purple-300">${song.genre}</span></div>
                                      </div>
                                    </div>
                                    <span class="text-[10px] font-mono text-slate-500">Track ${sIdx + 1}</span>
                                  </div>

                                  <!-- 플레이 버튼 & 유튜브 바로가기 링크 (잠김 상태 대응) -->
                                  <div class="flex items-center gap-2 pt-1 border-t border-white/5">
                                    ${isSelectedUnlocked ? `
                                      <!-- 인앱 재생 버튼 -->
                                      <button 
                                        class="cal-song-play-item flex-1 py-1.5 px-2.5 rounded-lg bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 border border-purple-500/30"
                                        data-id="${h.id}"
                                        data-sidx="${sIdx}"
                                      >
                                        <i data-lucide="play" class="w-3 h-3 fill-current"></i> 인앱 재생
                                      </button>

                                      <!-- 유튜브 공식 링크 버튼 -->
                                      <a 
                                        href="${songYtUrl}" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        class="py-1.5 px-3 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 border border-red-500/30"
                                        title="YouTube에서 새 창으로 듣기"
                                      >
                                        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                                        YouTube
                                      </a>
                                    ` : `
                                      <div class="w-full py-1.5 px-3 rounded-lg bg-slate-800/80 text-amber-300 text-center text-xs font-semibold border border-amber-500/20 flex items-center justify-center gap-1.5">
                                        <i data-lucide="lock" class="w-3 h-3"></i> 미래의 기념일 (D-${selectedDaysUntil}일 후 공개)
                                      </div>
                                    `}
                                  </div>
                                </div>
                              `;
                            }).join('')}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : `
                <div class="py-12 text-center space-y-3">
                  <div class="text-4xl">🗓️</div>
                  <h5 class="text-sm font-bold text-slate-300">등록된 기념일이 없습니다</h5>
                  <button id="cal-add-custom-day-btn" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition">
                    + ${this.currentMonth}월 ${this.selectedDay}일 나만의 기념일 등록
                  </button>
                </div>
              `}
            </div>

            <!-- 하단 안내 박스 -->
            <div class="p-3.5 rounded-2xl bg-purple-950/50 border border-purple-500/20 flex items-start gap-2.5 text-xs text-purple-200">
              <i data-lucide="info" class="w-4 h-4 text-pink-400 flex-shrink-0 mt-0.5"></i>
              <div class="space-y-0.5">
                <p class="font-bold text-white">음악 재생 정책 안내</p>
                <p class="text-[11px] text-purple-300 leading-snug">
                  오늘 이전의 <strong>지난 기념일 음악만 청취 및 YouTube 링크</strong>가 제공됩니다. 다가올 미래 기념일은 당일에 자동으로 해금됩니다!
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.bindEvents();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindEvents() {
    const prevBtn = document.getElementById('cal-prev-btn');
    const nextBtn = document.getElementById('cal-next-btn');
    const todayBtn = document.getElementById('cal-today-jump-btn');
    const pastToggleBtn = document.getElementById('cal-past-only-toggle');
    const addCustomBtn = document.getElementById('cal-add-custom-day-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentMonth === 1) {
          this.currentMonth = 12;
          this.currentYear--;
        } else {
          this.currentMonth--;
        }
        this.render();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentMonth === 12) {
          this.currentMonth = 1;
          this.currentYear++;
        } else {
          this.currentMonth++;
        }
        this.render();
      });
    }

    if (todayBtn) {
      todayBtn.addEventListener('click', () => {
        const now = new Date();
        this.currentYear = now.getFullYear();
        this.currentMonth = now.getMonth() + 1;
        this.selectedDay = now.getDate();
        this.render();
        Effects.showToast(`📅 오늘 날짜 (${this.currentMonth}월 ${this.selectedDay}일)로 이동했습니다.`, 'info');
      });
    }

    if (pastToggleBtn) {
      pastToggleBtn.addEventListener('click', () => {
        this.onlyPast = !this.onlyPast;
        this.buildHolidaysMap();
        this.render();
        Effects.showToast(this.onlyPast ? '⏳ 오늘 이전의 지난 기념일만 필터링합니다.' : '🌐 전체 캘린더를 표시합니다.', 'info');
      });
    }

    // 월 바로가기 퀵 버튼
    document.querySelectorAll('.cal-month-quick-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = parseInt(btn.getAttribute('data-m'), 10);
        this.currentMonth = m;
        this.selectedDay = 1;
        this.render();
      });
    });

    if (addCustomBtn) {
      addCustomBtn.addEventListener('click', () => {
        const customModal = document.getElementById('custom-holiday-modal');
        const monthInput = document.getElementById('custom-month');
        const dayInput = document.getElementById('custom-day');
        if (monthInput) monthInput.value = this.currentMonth;
        if (dayInput) dayInput.value = this.selectedDay;
        if (customModal) {
          customModal.classList.remove('hidden');
          customModal.classList.add('flex');
        }
      });
    }

    // 날짜 셀 클릭 시 선택 날짜 변경
    document.querySelectorAll('.calendar-cell').forEach(cell => {
      cell.addEventListener('click', (e) => {
        if (e.target.closest('.quick-cal-play-btn')) return;
        const d = parseInt(cell.getAttribute('data-day'), 10);
        this.selectedDay = d;
        this.render();
      });
    });

    // 달력 셀 내부 미니 재생/잠금 버튼
    document.querySelectorAll('.quick-cal-play-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const m = parseInt(btn.getAttribute('data-month'), 10);
        const d = parseInt(btn.getAttribute('data-day'), 10);
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const isUnlocked = btn.getAttribute('data-unlocked') === 'true';
        const key = `${m}-${d}`;
        const dayHolidays = this.holidaysMap[key];

        if (!isUnlocked) {
          const daysUntil = DateUtils.getDaysUntil(m, d);
          const hName = dayHolidays && dayHolidays[idx] ? dayHolidays[idx].name : `${m}월 ${d}일`;
          Effects.showToast(`🔒 <strong>${hName}</strong>은(는) 아직 지나지 않은 기념일입니다!<br>오늘 이전의 지난 기념일 음악만 청취하실 수 있습니다. (D-${daysUntil}일 후 공개)`, 'warning');
          return;
        }

        if (dayHolidays && dayHolidays[idx]) {
          const holiday = dayHolidays[idx];
          this.selectedDay = d;
          Player.loadPlaylist(holiday.songs, 0, holiday);
          Effects.triggerConfetti();
          this.render();
        }
      });
    });

    // 사이드 패널에서 개별 곡 재생
    document.querySelectorAll('.cal-song-play-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const sidx = parseInt(btn.getAttribute('data-sidx'), 10);
        const holiday = this.holidays.find(h => h.id === id);
        if (holiday && holiday.songs[sidx]) {
          if (!DateUtils.isUnlocked(holiday.month, holiday.day)) {
            const daysUntil = DateUtils.getDaysUntil(holiday.month, holiday.day);
            Effects.showToast(`🔒 <strong>${holiday.name}</strong>은 아직 오지 않은 기념일입니다. (D-${daysUntil})`, 'warning');
            return;
          }
          Player.loadPlaylist(holiday.songs, sidx, holiday);
        }
      });
    });

    // 사이드 패널에서 전곡 재생
    document.querySelectorAll('.cal-panel-play-all').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const holiday = this.holidays.find(h => h.id === id);
        if (holiday && holiday.songs.length > 0) {
          if (!DateUtils.isUnlocked(holiday.month, holiday.day)) {
            const daysUntil = DateUtils.getDaysUntil(holiday.month, holiday.day);
            Effects.showToast(`🔒 아직 지나지 않은 기념일입니다. 지난 기념일 음악만 들으실 수 있습니다. (D-${daysUntil})`, 'warning');
            return;
          }
          Player.loadPlaylist(holiday.songs, 0, holiday);
          Effects.triggerConfetti();
        }
      });
    });
  }
}
