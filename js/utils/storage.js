/**
 * FestaBeats - LocalStorage 관리 유틸리티
 */

const STORAGE_KEYS = {
  FAVORITES: 'festabeats_favorites',
  CUSTOM_HOLIDAYS: 'festabeats_custom_holidays',
  RECENT_SONGS: 'festabeats_recent_songs',
  THEME_MODE: 'festabeats_theme_mode'
};

export const Storage = {
  // 즐겨찾기(좋아요) 관리
  getFavorites() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to get favorites from storage', e);
      return [];
    }
  },

  isFavorite(holidayId) {
    const favs = this.getFavorites();
    return favs.includes(holidayId);
  },

  toggleFavorite(holidayId) {
    const favs = this.getFavorites();
    const index = favs.indexOf(holidayId);
    let isAdded = false;
    if (index > -1) {
      favs.splice(index, 1);
      isAdded = false;
    } else {
      favs.push(holidayId);
      isAdded = true;
    }
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
    return isAdded;
  },

  // 나만의 커스텀 기념일 관리
  getCustomHolidays() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_HOLIDAYS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to get custom holidays', e);
      return [];
    }
  },

  addCustomHoliday(holiday) {
    const list = this.getCustomHolidays();
    const newHoliday = {
      ...holiday,
      id: 'custom-' + Date.now(),
      isCustom: true
    };
    list.unshift(newHoliday);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_HOLIDAYS, JSON.stringify(list));
    return newHoliday;
  },

  removeCustomHoliday(holidayId) {
    let list = this.getCustomHolidays();
    list = list.filter(item => item.id !== holidayId);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_HOLIDAYS, JSON.stringify(list));
    return list;
  },

  // 최근 재생 곡
  getRecentSongs() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECENT_SONGS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecentSong(song, holiday) {
    try {
      let recents = this.getRecentSongs();
      recents = recents.filter(s => s.youtubeId !== song.youtubeId);
      recents.unshift({
        ...song,
        holidayName: holiday.name,
        holidayCountry: holiday.country,
        holidayFlag: holiday.flag,
        playedAt: new Date().toISOString()
      });
      if (recents.length > 20) recents = recents.slice(0, 20);
      localStorage.setItem(STORAGE_KEYS.RECENT_SONGS, JSON.stringify(recents));
    } catch (e) {
      console.error('Failed to save recent song', e);
    }
  }
};
