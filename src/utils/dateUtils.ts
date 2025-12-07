export const formatMatchDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const isMatchInPast = (dateString: string): boolean => {
  const matchDate = new Date(dateString);
  const now = new Date();
  return matchDate < now;
};

export const getMatchStatus = (match: {
  played: boolean;
  locked: boolean;
  date: string;
}): 'upcoming' | 'live' | 'finished' => {
  if (match.played) return 'finished';
  if (match.locked) return 'live';
  return 'upcoming';
};
