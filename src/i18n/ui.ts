import type { Lang } from '../types/quote';

export const uiLabels: Record<
  Lang,
  {
    appName: string;
    home: string;
    daily: string;
    explore: string;
    favorites: string;
    context: string;
    modernInsight: string;
    todayInsight: string;
    share: string;
    shareText: string;
    noFavorites: string;
    loading: string;
    error: string;
    retry: string;
    allFields: string;
    swipeHint: string;
    source: string;
    verified: string;
  }
> = {
  ko: {
    appName: 'PocketWisdom GPT',
    home: '홈',
    daily: '오늘',
    explore: '탐색',
    favorites: '즐겨찾기',
    context: '맥락',
    modernInsight: '현대 통찰',
    todayInsight: '오늘의 통찰',
    share: '공유',
    shareText: 'PocketWisdom GPT에서 AI/ML 명언을 발견했습니다',
    noFavorites: '아직 즐겨찾기한 명언이 없습니다',
    loading: '해설을 불러오는 중…',
    error: '해설을 불러오지 못했습니다',
    retry: '다시 시도',
    allFields: '전체',
    swipeHint: '좌우로 스와이프하여 탐색',
    source: '출처',
    verified: '검증됨',
  },
  en: {
    appName: 'PocketWisdom GPT',
    home: 'Home',
    daily: 'Today',
    explore: 'Explore',
    favorites: 'Favorites',
    context: 'Context',
    modernInsight: 'Modern Insight',
    todayInsight: "Today's Insight",
    share: 'Share',
    shareText: 'Discovered this AI/ML wisdom on PocketWisdom GPT',
    noFavorites: 'No favorites yet',
    loading: 'Loading insights…',
    error: 'Failed to load insights',
    retry: 'Retry',
    allFields: 'All',
    swipeHint: 'Swipe left or right to explore',
    source: 'Source',
    verified: 'Verified',
  },
  ja: {
    appName: 'PocketWisdom GPT',
    home: 'ホーム',
    daily: '今日',
    explore: '探索',
    favorites: 'お気に入り',
    context: '背景',
    modernInsight: '現代の洞察',
    todayInsight: '今日の洞察',
    share: '共有',
    shareText: 'PocketWisdom GPTでAI/MLの名言を発見しました',
    noFavorites: 'お気に入りはまだありません',
    loading: '解説を読み込み中…',
    error: '解説の読み込みに失敗しました',
    retry: '再試行',
    allFields: 'すべて',
    swipeHint: '左右にスワイプして探索',
    source: '出典',
    verified: '検証済み',
  },
};

export const fieldLabels: Record<Lang, Record<string, string>> = {
  ko: { ML: '머신러닝', DL: '딥러닝', RL: '강화학습', GenAI: '생성형 AI' },
  en: { ML: 'Machine Learning', DL: 'Deep Learning', RL: 'Reinforcement Learning', GenAI: 'Generative AI' },
  ja: { ML: '機械学習', DL: '深層学習', RL: '強化学習', GenAI: '生成AI' },
};
