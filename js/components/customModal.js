/**
 * FestaBeats - 나만의 기념일 등록 모달 및 관리 컴포넌트
 */

import { Storage } from '../utils/storage.js';
import { Effects } from '../utils/effects.js';

export class CustomHolidayModal {
  constructor(onHolidayAddedCallback) {
    this.onHolidayAdded = onHolidayAddedCallback;
    this.modal = document.getElementById('custom-holiday-modal');
    this.form = document.getElementById('custom-holiday-form');
    this.initEvents();
  }

  initEvents() {
    const openBtn = document.getElementById('open-custom-modal-btn');
    const closeBtn = document.getElementById('close-custom-modal-btn');
    const cancelBtn = document.getElementById('cancel-custom-modal-btn');

    if (openBtn) {
      openBtn.addEventListener('click', () => this.open());
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => this.close());
    }

    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  open() {
    if (this.modal) {
      this.modal.classList.remove('hidden');
      this.modal.classList.add('flex');
    }
  }

  close() {
    if (this.modal) {
      this.modal.classList.remove('flex');
      this.modal.classList.add('hidden');
      if (this.form) this.form.reset();
    }
  }

  handleSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('custom-name').value.trim();
    const month = parseInt(document.getElementById('custom-month').value, 10);
    const day = parseInt(document.getElementById('custom-day').value, 10);
    const country = document.getElementById('custom-country').value.trim() || '나만의 기념일';
    const flag = document.getElementById('custom-flag').value.trim() || '✨';
    const description = document.getElementById('custom-desc').value.trim() || '나만의 특별한 기념일입니다.';
    const songTitle = document.getElementById('custom-song-title').value.trim();
    const songArtist = document.getElementById('custom-song-artist').value.trim();
    let youtubeId = document.getElementById('custom-youtube-id').value.trim();
    const songReason = document.getElementById('custom-song-reason').value.trim() || '이 기념일과 어울리는 소중한 노래';

    if (!name || !songTitle || !songArtist) {
      Effects.showToast('⚠️ 기념일 이름과 노래 제목, 아티스트를 입력해주세요.', 'info');
      return;
    }

    // 유튜브 URL에서 ID 추출 (URL 또는 ID 형태 모두 지원)
    if (youtubeId.includes('youtube.com/watch?v=')) {
      const urlParams = new URLSearchParams(youtubeId.split('?')[1]);
      youtubeId = urlParams.get('v') || youtubeId;
    } else if (youtubeId.includes('youtu.be/')) {
      youtubeId = youtubeId.split('youtu.be/')[1].split('?')[0];
    }

    if (!youtubeId) {
      youtubeId = 'dQw4w9WgXcQ'; // 기본 fallback
    }

    const newHoliday = {
      name,
      englishName: 'My Special Day',
      month,
      day,
      country,
      flag,
      continent: 'global',
      category: 'love',
      mood: 'romantic',
      coverImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80',
      description,
      story: '사용자가 직접 등록한 특별하고 소중한 기념일입니다.',
      songs: [
        {
          title: songTitle,
          artist: songArtist,
          genre: 'Custom / Favorite',
          youtubeId,
          reason: songReason
        }
      ]
    };

    const saved = Storage.addCustomHoliday(newHoliday);
    Effects.showToast(`🎉 나만의 기념일 [${name}] 등록 완료!`, 'success');
    Effects.triggerConfetti();

    this.close();

    if (this.onHolidayAdded) {
      this.onHolidayAdded(saved);
    }
  }
}
