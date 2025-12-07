export interface Team {
  id: string;
  name: string;
  code: string; // 3-letter FIFA code
  flag: string; // emoji or URL
  group: string;
}

export interface Match {
  id: string;
  homeTeam: string; // team id
  awayTeam: string; // team id
  homeScore: number | null;
  awayScore: number | null;
  date: string; // ISO date string
  stage: 'group' | 'round-of-32' | 'round-of-16' | 'quarter-final' | 'semi-final' | 'third-place' | 'final';
  group?: string;
  played: boolean;
  locked: boolean; // true if match is in the past or currently happening
}

export interface GroupStanding {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface TournamentMode {
  mode: 'real' | 'simulation';
}

export interface TournamentData {
  teams: Team[];
  matches: Match[];
  currentDate: string; // ISO date string - used to determine which matches are locked
}
