/**
 * FestaBeats - 음악 플레이어 컨트롤러 (YouTube Iframe API 연동 및 지난 기념일 정책)
 */

import { Storage } from '../utils/storage.js';
import { Effects } from '../utils/effects.js';
import { DateUtils } from '../utils/dateUtils.js';

class PlayerController {
  constructor() {
    this.player = null;
    this.isReady = false;
    this.isPlaying = false;
    this.currentTrack = null;
    this.currentHoliday = null;
    this.playlist = [];
    this.currentIndex = 0;
    this.isMuted = false;
    this.volume = 80;
    this.progressInterval = null;

    this.initElements();
    this.initYouTubeAPI();
    this.bindEvents();
  }

  initElements() {
    this.miniPlayer = document.getElementById('mini-player');
    this.trackTitle = document.getElementById('player-track-title');
    this.trackArtist = document.getElementById('player-track-artist');
    this.holidayBadge = document.getElementById('player-holiday-badge');
    this.playPauseBtn = document.getElementById('player-play-pause-btn');
    this.playPauseIcon = document.getElementById('player-play-pause-icon');
    this.prevBtn = document.getElementById('player-prev-btn');
    this.nextBtn = document.getElementById('player-next-btn');
    this.progressBar = document.getElementById('player-progress-bar');
    this.progressFill = document.getElementById('player-progress-fill');
    this.currentTimeEl = document.getElementById('player-current-time');
    this.durationTimeEl = document.getElementById('player-duration-time');
    this.volumeSlider = document.getElementById('player-volume-slider');
    this.volumeBtn = document.getElementById('player-volume-btn');
    this.volumeIcon = document.getElementById('player-volume-icon');
    this.vinylCover = document.getElementById('player-vinyl-cover');
    this.modalPlayer = document.getElementById('player-modal');
    this.modalCloseBtn = document.getElementById('modal-close-btn');
    this.openModalBtn = document.getElementById('player-open-modal-btn');
    this.reasonText = document.getElementById('player-reason-text');
    this.ytDirectLinkBtn = document.getElementById('player-yt-direct-link');
  }

  initYouTubeAPI() {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    window.onYouTubeIframeAPIReady = () => {
      this.player = new YT.Player('yt-player-iframe', {
        height: '100%',
        width: '100%',
        playerVars: {
          autoplay: 1,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          origin: window.location.origin
        },
        events: {
          onReady: () => {
            this.isReady = true;
            this.player.setVolume(this.volume);
          },
          onStateChange: (event) => {
            this.onPlayerStateChange(event);
          },
          onError: (event) => {
            console.warn('YouTube Player Error', event.data);
            if (this.currentTrack) {
              const ytUrl = DateUtils.getYouTubeUrl(this.currentTrack.youtubeId, this.currentTrack.title, this.currentTrack.artist);
              Effects.showToast(`🎶 <strong>${this.currentTrack.title}</strong>은 저작권 정책으로 인해 YouTube 공식 페이지에서 바로 감상하실 수 있습니다.`, 'music');
            }
          }
        }
      });
    };
  }

  bindEvents() {
    if (this.playPauseBtn) {
      this.playPauseBtn.addEventListener('click', () => this.togglePlay());
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevTrack());
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextTrack());
    }

    if (this.progressBar) {
      this.progressBar.addEventListener('click', (e) => {
        if (!this.player || !this.isReady) return;
        const rect = this.progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const duration = this.player.getDuration() || 0;
        if (duration > 0) {
          const seekTo = (clickX / width) * duration;
          this.player.seekTo(seekTo, true);
        }
      });
    }

    if (this.volumeSlider) {
      this.volumeSlider.addEventListener('input', (e) => {
        this.setVolume(parseInt(e.target.value, 10));
      });
    }

    if (this.volumeBtn) {
      this.volumeBtn.addEventListener('click', () => {
        this.toggleMute();
      });
    }

    if (this.openModalBtn) {
      this.openModalBtn.addEventListener('click', () => {
        this.openPlayerModal();
      });
    }

    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => {
        this.closePlayerModal();
      });
    }
  }

  loadPlaylist(songs, startIndex = 0, holidayInfo = null) {
    if (!songs || songs.length === 0) return;

    // 지난 기념일 검증
    if (holidayInfo && !DateUtils.isUnlocked(holidayInfo.month, holidayInfo.day)) {
      const diff = DateUtils.getDaysUntil(holidayInfo.month, holidayInfo.day);
      Effects.showToast(`🔒 <strong>${holidayInfo.name}</strong>은(는) 아직 오지 않은 미래 기념일입니다!<br>오늘 이전의 지난 기념일 음악만 청취하실 수 있습니다. (D-${diff}일 후 해금)`, 'warning');
      return;
    }

    this.playlist = songs;
    this.currentIndex = startIndex;
    this.currentHoliday = holidayInfo;
    this.playCurrentTrack();
  }

  playCurrentTrack() {
    const track = this.playlist[this.currentIndex];
    if (!track) return;

    this.currentTrack = track;
    this.updateUI(track);

    if (this.currentHoliday) {
      Storage.addRecentSong(track, this.currentHoliday);
    }

    if (this.isReady && this.player && this.player.loadVideoById) {
      try {
        if (track.youtubeId && track.youtubeId.length > 5) {
          this.player.loadVideoById(track.youtubeId);
        }
        this.isPlaying = true;
        this.updatePlayStateUI(true);
        this.startProgressTimer();
      } catch (err) {
        console.warn('Player load error', err);
      }
    } else {
      setTimeout(() => {
        if (this.player && this.player.loadVideoById && track.youtubeId) {
          try {
            this.player.loadVideoById(track.youtubeId);
            this.isPlaying = true;
            this.updatePlayStateUI(true);
            this.startProgressTimer();
          } catch(e) {}
        }
      }, 800);
    }

    const ytLink = DateUtils.getYouTubeUrl(track.youtubeId, track.title, track.artist);
    Effects.showToast(`🎶 <strong>${track.title}</strong> - ${track.artist} (YouTube 공식 음원 연동)`, 'music');
  }

  togglePlay() {
    if (!this.player || !this.isReady) return;
    if (this.isPlaying) {
      this.player.pauseVideo();
      this.isPlaying = false;
      this.updatePlayStateUI(false);
      this.stopProgressTimer();
    } else {
      this.player.playVideo();
      this.isPlaying = true;
      this.updatePlayStateUI(true);
      this.startProgressTimer();
    }
  }

  nextTrack() {
    if (this.playlist.length <= 1) return;
    this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    this.playCurrentTrack();
  }

  prevTrack() {
    if (this.playlist.length <= 1) return;
    this.currentIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.playCurrentTrack();
  }

  setVolume(val) {
    this.volume = val;
    if (this.player && this.isReady) {
      this.player.setVolume(val);
      this.isMuted = val === 0;
      this.updateVolumeUI();
    }
  }

  toggleMute() {
    if (!this.player || !this.isReady) return;
    if (this.isMuted) {
      this.player.unMute();
      this.isMuted = false;
      this.player.setVolume(this.volume || 70);
    } else {
      this.player.mute();
      this.isMuted = true;
    }
    this.updateVolumeUI();
  }

  updateVolumeUI() {
    if (this.volumeIcon) {
      if (this.isMuted || this.volume === 0) {
        this.volumeIcon.setAttribute('data-lucide', 'volume-x');
      } else if (this.volume < 50) {
        this.volumeIcon.setAttribute('data-lucide', 'volume-1');
      } else {
        this.volumeIcon.setAttribute('data-lucide', 'volume-2');
      }
      if (window.lucide) window.lucide.createIcons();
    }
  }

  onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
      this.isPlaying = true;
      this.updatePlayStateUI(true);
      this.startProgressTimer();
    } else if (event.data === YT.PlayerState.PAUSED) {
      this.isPlaying = false;
      this.updatePlayStateUI(false);
      this.stopProgressTimer();
    } else if (event.data === YT.PlayerState.ENDED) {
      this.nextTrack();
    }
  }

  updateUI(track) {
    if (this.miniPlayer) {
      this.miniPlayer.classList.remove('translate-y-full', 'opacity-0');
      this.miniPlayer.classList.add('translate-y-0', 'opacity-100');
    }

    if (this.trackTitle) this.trackTitle.textContent = track.title;
    if (this.trackArtist) this.trackArtist.textContent = track.artist;
    
    if (this.holidayBadge && this.currentHoliday) {
      this.holidayBadge.innerHTML = `${this.currentHoliday.flag} ${this.currentHoliday.name}`;
      this.holidayBadge.classList.remove('hidden');
    }

    if (this.reasonText) {
      this.reasonText.textContent = track.reason || '기념일의 특별한 분위기를 돋우는 추천곡입니다.';
    }

    // 유튜브 바로가기 링크 버튼 갱신
    const ytUrl = DateUtils.getYouTubeUrl(track.youtubeId, track.title, track.artist);
    const ytMusicUrl = DateUtils.getYouTubeMusicUrl(track.title, track.artist);

    if (this.ytDirectLinkBtn) {
      this.ytDirectLinkBtn.href = ytUrl;
      this.ytDirectLinkBtn.classList.remove('hidden');
    }

    // 모달창 정보 업데이트
    const modalTrack = document.getElementById('modal-track-title');
    const modalArtist = document.getElementById('modal-track-artist');
    const modalGenre = document.getElementById('modal-track-genre');
    const modalReason = document.getElementById('modal-track-reason');
    const modalHoliday = document.getElementById('modal-holiday-name');
    const modalYtLink = document.getElementById('modal-yt-direct-link');
    const modalYtMusicLink = document.getElementById('modal-ytmusic-direct-link');

    if (modalTrack) modalTrack.textContent = track.title;
    if (modalArtist) modalArtist.textContent = track.artist;
    if (modalGenre) modalGenre.textContent = track.genre || 'Music';
    if (modalReason) modalReason.textContent = `💡 추천 이유: ${track.reason || ''}`;
    if (modalHoliday && this.currentHoliday) {
      modalHoliday.textContent = `${this.currentHoliday.flag} ${this.currentHoliday.name} (${this.currentHoliday.month}월 ${this.currentHoliday.day}일)`;
    }
    if (modalYtLink) {
      modalYtLink.href = ytUrl;
    }
    if (modalYtMusicLink) {
      modalYtMusicLink.href = ytMusicUrl;
    }
  }

  updatePlayStateUI(isPlaying) {
    if (this.playPauseIcon) {
      this.playPauseIcon.setAttribute('data-lucide', isPlaying ? 'pause' : 'play');
      if (window.lucide) window.lucide.createIcons();
    }

    if (this.vinylCover) {
      if (isPlaying) {
        this.vinylCover.classList.add('animate-spin-slow');
      } else {
        this.vinylCover.classList.remove('animate-spin-slow');
      }
    }

    const soundWaves = document.getElementById('player-soundwaves');
    if (soundWaves) {
      soundWaves.style.opacity = isPlaying ? '1' : '0.2';
    }
  }

  startProgressTimer() {
    this.stopProgressTimer();
    this.progressInterval = setInterval(() => {
      if (!this.player || !this.isReady || !this.isPlaying) return;
      
      const currentTime = this.player.getCurrentTime() || 0;
      const duration = this.player.getDuration() || 0;

      if (duration > 0) {
        const percent = (currentTime / duration) * 100;
        if (this.progressFill) this.progressFill.style.width = `${percent}%`;
        if (this.currentTimeEl) this.currentTimeEl.textContent = this.formatTime(currentTime);
        if (this.durationTimeEl) this.durationTimeEl.textContent = this.formatTime(duration);
      }
    }, 500);
  }

  stopProgressTimer() {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  }

  formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  openPlayerModal() {
    if (this.modalPlayer) {
      this.modalPlayer.classList.remove('hidden');
      this.modalPlayer.classList.add('flex');
    }
  }

  closePlayerModal() {
    if (this.modalPlayer) {
      this.modalPlayer.classList.remove('flex');
      this.modalPlayer.classList.add('hidden');
    }
  }
}

export const Player = new PlayerController();
