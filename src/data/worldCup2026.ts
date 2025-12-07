import { Team, Match } from '../types';

// World Cup 2026 will be hosted by USA, Canada, and Mexico
// 48 teams, 12 groups of 4 teams each
// Top 2 from each group advance to Round of 32

export const teams: Team[] = [
  // Group A
  { id: 'team-1', name: 'Mexico', code: 'MEX', flag: '🇲🇽', group: 'A' },
  { id: 'team-2', name: 'TBD', code: 'TBD', flag: '🏴', group: 'A' },
  { id: 'team-3', name: 'TBD', code: 'TBD', flag: '🏴', group: 'A' },
  { id: 'team-4', name: 'TBD', code: 'TBD', flag: '🏴', group: 'A' },

  // Group B
  { id: 'team-5', name: 'USA', code: 'USA', flag: '🇺🇸', group: 'B' },
  { id: 'team-6', name: 'TBD', code: 'TBD', flag: '🏴', group: 'B' },
  { id: 'team-7', name: 'TBD', code: 'TBD', flag: '🏴', group: 'B' },
  { id: 'team-8', name: 'TBD', code: 'TBD', flag: '🏴', group: 'B' },

  // Group C
  { id: 'team-9', name: 'Canada', code: 'CAN', flag: '🇨🇦', group: 'C' },
  { id: 'team-10', name: 'TBD', code: 'TBD', flag: '🏴', group: 'C' },
  { id: 'team-11', name: 'TBD', code: 'TBD', flag: '🏴', group: 'C' },
  { id: 'team-12', name: 'TBD', code: 'TBD', flag: '🏴', group: 'C' },

  // Group D
  { id: 'team-13', name: 'Brazil', code: 'BRA', flag: '🇧🇷', group: 'D' },
  { id: 'team-14', name: 'TBD', code: 'TBD', flag: '🏴', group: 'D' },
  { id: 'team-15', name: 'TBD', code: 'TBD', flag: '🏴', group: 'D' },
  { id: 'team-16', name: 'TBD', code: 'TBD', flag: '🏴', group: 'D' },

  // Group E
  { id: 'team-17', name: 'Argentina', code: 'ARG', flag: '🇦🇷', group: 'E' },
  { id: 'team-18', name: 'TBD', code: 'TBD', flag: '🏴', group: 'E' },
  { id: 'team-19', name: 'TBD', code: 'TBD', flag: '🏴', group: 'E' },
  { id: 'team-20', name: 'TBD', code: 'TBD', flag: '🏴', group: 'E' },

  // Group F
  { id: 'team-21', name: 'Germany', code: 'GER', flag: '🇩🇪', group: 'F' },
  { id: 'team-22', name: 'TBD', code: 'TBD', flag: '🏴', group: 'F' },
  { id: 'team-23', name: 'TBD', code: 'TBD', flag: '🏴', group: 'F' },
  { id: 'team-24', name: 'TBD', code: 'TBD', flag: '🏴', group: 'F' },

  // Group G
  { id: 'team-25', name: 'France', code: 'FRA', flag: '🇫🇷', group: 'G' },
  { id: 'team-26', name: 'TBD', code: 'TBD', flag: '🏴', group: 'G' },
  { id: 'team-27', name: 'TBD', code: 'TBD', flag: '🏴', group: 'G' },
  { id: 'team-28', name: 'TBD', code: 'TBD', flag: '🏴', group: 'G' },

  // Group H
  { id: 'team-29', name: 'Spain', code: 'ESP', flag: '🇪🇸', group: 'H' },
  { id: 'team-30', name: 'TBD', code: 'TBD', flag: '🏴', group: 'H' },
  { id: 'team-31', name: 'TBD', code: 'TBD', flag: '🏴', group: 'H' },
  { id: 'team-32', name: 'TBD', code: 'TBD', flag: '🏴', group: 'H' },

  // Group I
  { id: 'team-33', name: 'England', code: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'I' },
  { id: 'team-34', name: 'TBD', code: 'TBD', flag: '🏴', group: 'I' },
  { id: 'team-35', name: 'TBD', code: 'TBD', flag: '🏴', group: 'I' },
  { id: 'team-36', name: 'TBD', code: 'TBD', flag: '🏴', group: 'I' },

  // Group J
  { id: 'team-37', name: 'Portugal', code: 'POR', flag: '🇵🇹', group: 'J' },
  { id: 'team-38', name: 'TBD', code: 'TBD', flag: '🏴', group: 'J' },
  { id: 'team-39', name: 'TBD', code: 'TBD', flag: '🏴', group: 'J' },
  { id: 'team-40', name: 'TBD', code: 'TBD', flag: '🏴', group: 'J' },

  // Group K
  { id: 'team-41', name: 'Netherlands', code: 'NED', flag: '🇳🇱', group: 'K' },
  { id: 'team-42', name: 'TBD', code: 'TBD', flag: '🏴', group: 'K' },
  { id: 'team-43', name: 'TBD', code: 'TBD', flag: '🏴', group: 'K' },
  { id: 'team-44', name: 'TBD', code: 'TBD', flag: '🏴', group: 'K' },

  // Group L
  { id: 'team-45', name: 'Belgium', code: 'BEL', flag: '🇧🇪', group: 'L' },
  { id: 'team-46', name: 'TBD', code: 'TBD', flag: '🏴', group: 'L' },
  { id: 'team-47', name: 'TBD', code: 'TBD', flag: '🏴', group: 'L' },
  { id: 'team-48', name: 'TBD', code: 'TBD', flag: '🏴', group: 'L' },
];

// Generate group stage matches
const generateGroupMatches = (): Match[] => {
  const matches: Match[] = [];
  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  let matchId = 1;

  // Tournament starts June 11, 2026
  let currentDate = new Date('2026-06-11');

  groups.forEach(group => {
    const groupTeams = teams.filter(t => t.group === group);

    // Generate all possible match combinations (each team plays all others once)
    for (let i = 0; i < groupTeams.length; i++) {
      for (let j = i + 1; j < groupTeams.length; j++) {
        matches.push({
          id: `match-${matchId}`,
          homeTeam: groupTeams[i].id,
          awayTeam: groupTeams[j].id,
          homeScore: null,
          awayScore: null,
          date: currentDate.toISOString(),
          stage: 'group',
          group: group,
          played: false,
          locked: false,
        });
        matchId++;

        // Increment date by 3 days for next match
        currentDate = new Date(currentDate.getTime() + 3 * 24 * 60 * 60 * 1000);
      }
    }
  });

  return matches;
};

export const initialMatches: Match[] = generateGroupMatches();

// Placeholder for knockout stage matches
// These will be generated dynamically based on group results
export const generateKnockoutMatches = (groupWinners: string[], groupRunnerUps: string[]): Match[] => {
  const matches: Match[] = [];
  let matchId = 1000;

  // Round of 32 (24 teams: top 2 from each of 12 groups)
  // This is a simplified version - actual bracket would follow FIFA rules
  for (let i = 0; i < 12; i++) {
    matches.push({
      id: `ro32-${matchId}`,
      homeTeam: groupWinners[i] || 'TBD',
      awayTeam: groupRunnerUps[11 - i] || 'TBD',
      homeScore: null,
      awayScore: null,
      date: new Date('2026-06-27').toISOString(),
      stage: 'round-of-32',
      played: false,
      locked: false,
    });
    matchId++;
  }

  return matches;
};
