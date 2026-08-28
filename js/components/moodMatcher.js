/**
 * FestaBeats - 감정/무드 매처 & 랜덤 기념일 룰렛 컴포넌트
 * - 지난 기념일 정책 및 유튜브 링크 연동
 */

import { MOODS } from '../data/holidays.js';
import { Effects } from '../utils/effects.js';
import { DateUtils } from '../utils/dateUtils.js';

export class MoodMatcherComponent {
  constructor(holidaysData, onSelectHolidayCallback) {
    this.holidays = holidaysData;
    this.onSelectHoliday = onSelectHolidayCallback;
    this.isSpinning = false;
  }

  openRouletteModal() {
    const modal = document.getElementById('roulette-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    this.renderMoodCards();
  }

  closeRouletteModal() {
    const modal = document.getElementById('roulette-modal');
    if (!modal) return;
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }

  renderMoodCards() {
    const container = document.getElementById('mood-cards-container');
    if (!container) return;

    let html = '';
    Object.values(MOODS).forEach(mood => {
      if (mood.id === 'all') return;
      html += `
        <button 
          data-mood="${mood.id}" 
          class="mood-select-btn p-4 rounded-2xl bg-slate-800/80 hover:bg-gradient-to-br ${mood.color || 'from-purple-600 to-indigo-600'} border border-white/10 hover:border-white/30 text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl group"
        >
          <div class="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300 inline-block">${mood.emoji}</div>
          <div class="font-bold text-white text-sm">${mood.label}</div>
          <div class="text-[11px] text-slate-400 group-hover:text-white/80 mt-1">지난 기념일 & 음악 추천</div>
        </button>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.mood-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const moodId = btn.getAttribute('data-mood');
        this.pickByMood(moodId);
      });
    });

    const spinBtn = document.getElementById('spin-roulette-btn');
    if (spinBtn) {
      spinBtn.onclick = () => this.spinRoulette();
    }
  }

  pickByMood(moodId) {
    // 지난 기념일 우선 필터링
    const unlockedList = this.holidays.filter(h => DateUtils.isUnlocked(h.month, h.day) && h.mood === moodId);
    const pool = unlockedList.length > 0 ? unlockedList : this.holidays.filter(h => h.mood === moodId);
    if (pool.length === 0) return;

    const randomPick = pool[Math.floor(Math.random() * pool.length)];
    this.showResult(randomPick);
  }

  spinRoulette() {
    if (this.isSpinning) return;
    this.isSpinning = true;

    const rouletteBox = document.getElementById('roulette-display-box');
    const spinBtn = document.getElementById('spin-roulette-btn');
    
    if (spinBtn) spinBtn.disabled = true;

    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      const randomHoliday = this.holidays[Math.floor(Math.random() * this.holidays.length)];
      if (rouletteBox) {
        rouletteBox.innerHTML = `
          <div class="text-5xl mb-2 animate-bounce">${randomHoliday.flag}</div>
          <div class="text-lg font-bold text-purple-300 truncate">${randomHoliday.name}</div>
          <div class="text-xs text-slate-400">${randomHoliday.country} · ${randomHoliday.month}월 ${randomHoliday.day}일</div>
        `;
      }
      count++;
      if (count >= maxCount) {
        clearInterval(interval);
        this.isSpinning = false;
        if (spinBtn) spinBtn.disabled = false;
        
        // 결과는 해금된(지난) 기념일 풀에서 우선 선택
        const unlockedList = this.holidays.filter(h => DateUtils.isUnlocked(h.month, h.day));
        const finalPool = unlockedList.length > 0 ? unlockedList : this.holidays;
        const finalHoliday = finalPool[Math.floor(Math.random() * finalPool.length)];
        this.showResult(finalHoliday);
        Effects.triggerConfetti();
      }
    }, 100);
  }

  showResult(holiday) {
    const resultBox = document.getElementById('roulette-result-box');
    if (!resultBox) return;

    const isUnlocked = DateUtils.isUnlocked(holiday.month, holiday.day);
    const daysUntil = DateUtils.getDaysUntil(holiday.month, holiday.day);
    const ytUrl = DateUtils.getYouTubeUrl(holiday.songs[0].youtubeId, holiday.songs[0].title, holiday.songs[0].artist);

    resultBox.classList.remove('hidden');
    resultBox.innerHTML = `
      <div class="p-6 rounded-3xl bg-gradient-to-br from-purple-900/60 via-slate-900/80 to-pink-900/40 border border-purple-500/40 shadow-2xl animate-fade-in text-center">
        <span class="inline-block px-3 py-1 bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-semibold rounded-full mb-3">
          🎉 오늘의 발견 ${isUnlocked ? '(✨ 지난 기념일)' : `(🔒 D-${daysUntil})`}
        </span>
        <div class="text-4xl mb-2">${holiday.flag}</div>
        <h4 class="text-2xl font-bold text-white mb-1">${holiday.name}</h4>
        <p class="text-xs text-purple-300 font-medium mb-3">${holiday.englishName} · ${holiday.month}월 ${holiday.day}일 (${holiday.country})</p>
        <p class="text-sm text-slate-300 mb-5 line-clamp-2">${holiday.description}</p>

        <div class="bg-black/30 p-3 rounded-2xl border border-white/5 mb-5 text-left">
          <div class="text-xs text-slate-400 mb-1">🎧 추천 음악:</div>
          <div class="font-bold text-white text-sm truncate">${holiday.songs[0].title} - ${holiday.songs[0].artist}</div>
          <div class="text-xs text-purple-300 mt-0.5 truncate">${holiday.songs[0].reason}</div>
        </div>

        <div class="flex flex-col sm:flex-row gap-2">
          ${isUnlocked ? `
            <button id="roulette-play-btn" class="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 transition">
              <i data-lucide="play" class="w-4 h-4 fill-white"></i> 이 음악 바로 듣기
            </button>
            <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white font-bold text-sm border border-red-500/30 flex items-center justify-center gap-1.5 transition">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> YouTube
            </a>
          ` : `
            <div class="flex-1 py-3 px-4 rounded-xl bg-slate-800 text-amber-300 font-bold text-xs border border-amber-500/20 flex items-center justify-center gap-1.5">
              <i data-lucide="lock" class="w-4 h-4"></i> 미래의 기념일 (D-${daysUntil}일 후 공개)
            </div>
          `}
          <button id="roulette-view-btn" class="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-white/10 transition">
            상세 보기
          </button>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    const playBtn = document.getElementById('roulette-play-btn');
    const viewBtn = document.getElementById('roulette-view-btn');

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        this.closeRouletteModal();
        if (this.onSelectHoliday) {
          this.onSelectHoliday(holiday, true);
        }
      });
    }

    if (viewBtn) {
      viewBtn.addEventListener('click', () => {
        this.closeRouletteModal();
        if (this.onSelectHoliday) {
          this.onSelectHoliday(holiday, false);
        }
      });
    }
  }
}
