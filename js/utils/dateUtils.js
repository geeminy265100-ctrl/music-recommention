/**
 * FestaBeats - 날짜 및 기념일 해금 상태 유틸리티
 */

export class DateUtils {
  /**
   * 해당 기념일이 오늘 또는 과거(지난 기념일)인지 여부 확인
   * @param {number} month (1~12)
   * @param {number} day (1~31)
   * @returns {boolean} true: 지난 기념일/오늘 (해금됨), false: 다가올 미래 기념일 (잠김)
   */
  static isUnlocked(month, day) {
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();

    if (month < currentMonth) return true;
    if (month === currentMonth && day <= currentDay) return true;
    return false;
  }

  /**
   * 오늘 기준으로 해당 기념일까지 남은 일수 계산
   * @param {number} month (1~12)
   * @param {number} day (1~31)
   * @returns {number} 남은 일수 (D-Day)
   */
  static getDaysUntil(month, day) {
    const today = new Date();
    const currentYear = today.getFullYear();
    const todayZero = new Date(currentYear, today.getMonth(), today.getDate());
    const targetDate = new Date(currentYear, month - 1, day);
    
    const diffTime = targetDate - todayZero;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  /**
   * D-Day 텍스트 포맷 (예: '오늘 D-Day', 'D-12', '지남 D+45')
   */
  static getDDayString(month, day) {
    const diff = this.getDaysUntil(month, day);
    if (diff === 0) return 'D-Day (오늘)';
    if (diff > 0) return `D-${diff}`;
    return `지남 (D+${Math.abs(diff)})`;
  }

  /**
   * 100% 작동 보장 유튜브 공식 검색/재생 링크 생성 (삭제/비공개 영상 에러 원천 방지)
   * @param {string} youtubeId 
   * @param {string} title 
   * @param {string} artist 
   */
  static getYouTubeUrl(youtubeId, title = '', artist = '') {
    // 제목과 아티스트 명으로 YouTube 공식 다이렉트 검색 링크 생성
    const query = encodeURIComponent(`${artist} ${title} official`.trim());
    return `https://www.youtube.com/results?search_query=${query}`;
  }

  /**
   * YouTube Music 다이렉트 스트리밍 링크
   */
  static getYouTubeMusicUrl(title = '', artist = '') {
    const query = encodeURIComponent(`${artist} ${title}`.trim());
    return `https://music.youtube.com/search?q=${query}`;
  }
}
