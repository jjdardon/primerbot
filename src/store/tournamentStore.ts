import { create } from 'zustand';
import { Match, Team, TournamentMode, GroupStanding } from '../types';
import { teams as initialTeams, initialMatches } from '../data/worldCup2026';

interface TournamentStore {
  mode: TournamentMode['mode'];
  teams: Team[];
  matches: Match[];
  currentDate: string;

  // Actions
  setMode: (mode: TournamentMode['mode']) => void;
  updateMatchScore: (matchId: string, homeScore: number, awayScore: number) => void;
  lockPastMatches: () => void;
  resetSimulation: () => void;
  getGroupStandings: (group: string) => GroupStanding[];
  getMatchesByGroup: (group: string) => Match[];
  getMatchesByStage: (stage: Match['stage']) => Match[];
}

export const useTournamentStore = create<TournamentStore>((set, get) => ({
  mode: 'simulation',
  teams: initialTeams,
  matches: initialMatches,
  currentDate: new Date().toISOString(),

  setMode: (mode) => set({ mode }),

  updateMatchScore: (matchId, homeScore, awayScore) => {
    set((state) => ({
      matches: state.matches.map((match) =>
        match.id === matchId && !match.locked
          ? {
              ...match,
              homeScore,
              awayScore,
              played: true,
            }
          : match
      ),
    }));
  },

  lockPastMatches: () => {
    const currentDate = new Date(get().currentDate);

    set((state) => ({
      matches: state.matches.map((match) => {
        const matchDate = new Date(match.date);
        return {
          ...match,
          locked: matchDate <= currentDate,
        };
      }),
    }));
  },

  resetSimulation: () => {
    set({
      matches: initialMatches.map((match) => ({
        ...match,
        homeScore: match.locked ? match.homeScore : null,
        awayScore: match.locked ? match.awayScore : null,
        played: match.locked ? match.played : false,
      })),
    });
  },

  getGroupStandings: (group) => {
    const state = get();
    const groupTeams = state.teams.filter((t) => t.group === group);
    const groupMatches = state.matches.filter((m) => m.group === group && m.played);

    const standings: { [teamId: string]: GroupStanding } = {};

    // Initialize standings
    groupTeams.forEach((team) => {
      standings[team.id] = {
        teamId: team.id,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        goalDifference: 0,
        points: 0,
      };
    });

    // Calculate standings from matches
    groupMatches.forEach((match) => {
      if (match.homeScore === null || match.awayScore === null) return;

      const homeTeam = standings[match.homeTeam];
      const awayTeam = standings[match.awayTeam];

      homeTeam.played++;
      awayTeam.played++;

      homeTeam.goalsFor += match.homeScore;
      homeTeam.goalsAgainst += match.awayScore;
      awayTeam.goalsFor += match.awayScore;
      awayTeam.goalsAgainst += match.homeScore;

      if (match.homeScore > match.awayScore) {
        homeTeam.won++;
        homeTeam.points += 3;
        awayTeam.lost++;
      } else if (match.homeScore < match.awayScore) {
        awayTeam.won++;
        awayTeam.points += 3;
        homeTeam.lost++;
      } else {
        homeTeam.drawn++;
        awayTeam.drawn++;
        homeTeam.points += 1;
        awayTeam.points += 1;
      }

      homeTeam.goalDifference = homeTeam.goalsFor - homeTeam.goalsAgainst;
      awayTeam.goalDifference = awayTeam.goalsFor - awayTeam.goalsAgainst;
    });

    // Sort by points, then goal difference, then goals scored
    return Object.values(standings).sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
      return b.goalsFor - a.goalsFor;
    });
  },

  getMatchesByGroup: (group) => {
    return get().matches.filter((m) => m.group === group);
  },

  getMatchesByStage: (stage) => {
    return get().matches.filter((m) => m.stage === stage);
  },
}));
