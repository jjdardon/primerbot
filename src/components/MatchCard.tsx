import { Match, Team } from '../types';
import { formatMatchDate } from '../utils/dateUtils';
import { useTournamentStore } from '../store/tournamentStore';
import { useState } from 'react';

interface MatchCardProps {
  match: Match;
}

export const MatchCard = ({ match }: MatchCardProps) => {
  const { teams, mode, updateMatchScore } = useTournamentStore();
  const [homeScore, setHomeScore] = useState<string>(match.homeScore?.toString() || '');
  const [awayScore, setAwayScore] = useState<string>(match.awayScore?.toString() || '');

  const homeTeam = teams.find((t) => t.id === match.homeTeam) as Team;
  const awayTeam = teams.find((t) => t.id === match.awayTeam) as Team;

  const isSimulationMode = mode === 'simulation';
  const canEdit = isSimulationMode && !match.locked;

  const handleScoreUpdate = () => {
    const home = parseInt(homeScore);
    const away = parseInt(awayScore);

    if (!isNaN(home) && !isNaN(away) && home >= 0 && away >= 0) {
      updateMatchScore(match.id, home, away);
    }
  };

  const handleHomeScoreChange = (value: string) => {
    setHomeScore(value);
  };

  const handleAwayScoreChange = (value: string) => {
    setAwayScore(value);
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 mb-3 border-l-4 ${
      match.locked ? 'border-red-500' : match.played ? 'border-green-500' : 'border-gray-300'
    }`}>
      <div className="text-xs text-gray-500 mb-2">
        {formatMatchDate(match.date)}
        {match.locked && <span className="ml-2 text-red-600 font-semibold">🔒 LOCKED</span>}
      </div>

      <div className="flex items-center justify-between">
        {/* Home Team */}
        <div className="flex items-center space-x-2 flex-1">
          <span className="text-2xl">{homeTeam.flag}</span>
          <span className="font-semibold text-gray-800">{homeTeam.name}</span>
        </div>

        {/* Score Display/Input */}
        <div className="flex items-center space-x-4 mx-4">
          {canEdit ? (
            <>
              <input
                type="number"
                min="0"
                value={homeScore}
                onChange={(e) => handleHomeScoreChange(e.target.value)}
                onBlur={handleScoreUpdate}
                className="w-12 h-12 text-center text-xl font-bold border-2 border-wc-primary rounded focus:outline-none focus:ring-2 focus:ring-wc-accent"
                placeholder="-"
              />
              <span className="text-2xl font-bold text-gray-400">:</span>
              <input
                type="number"
                min="0"
                value={awayScore}
                onChange={(e) => handleAwayScoreChange(e.target.value)}
                onBlur={handleScoreUpdate}
                className="w-12 h-12 text-center text-xl font-bold border-2 border-wc-primary rounded focus:outline-none focus:ring-2 focus:ring-wc-accent"
                placeholder="-"
              />
            </>
          ) : (
            <div className="flex items-center space-x-4">
              <span className="text-2xl font-bold text-gray-800">
                {match.homeScore ?? '-'}
              </span>
              <span className="text-2xl font-bold text-gray-400">:</span>
              <span className="text-2xl font-bold text-gray-800">
                {match.awayScore ?? '-'}
              </span>
            </div>
          )}
        </div>

        {/* Away Team */}
        <div className="flex items-center space-x-2 flex-1 justify-end">
          <span className="font-semibold text-gray-800">{awayTeam.name}</span>
          <span className="text-2xl">{awayTeam.flag}</span>
        </div>
      </div>

      {!match.played && !match.locked && (
        <div className="mt-2 text-xs text-gray-400 text-center">
          {isSimulationMode ? 'Enter scores to simulate' : 'Waiting for match...'}
        </div>
      )}
    </div>
  );
};
