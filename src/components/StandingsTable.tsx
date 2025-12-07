import { GroupStanding, Team } from '../types';
import { useTournamentStore } from '../store/tournamentStore';

interface StandingsTableProps {
  group: string;
}

export const StandingsTable = ({ group }: StandingsTableProps) => {
  const { teams, getGroupStandings } = useTournamentStore();
  const standings = getGroupStandings(group);

  const getTeamById = (teamId: string): Team | undefined => {
    return teams.find((t) => t.id === teamId);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-wc-primary text-white px-4 py-3">
        <h3 className="text-lg font-bold">Group {group} Standings</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">#</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Team</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">P</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">W</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">D</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">L</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">GF</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">GA</th>
              <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600">GD</th>
              <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((standing, index) => {
              const team = getTeamById(standing.teamId);
              const isQualified = index < 2; // Top 2 qualify

              return (
                <tr
                  key={standing.teamId}
                  className={`border-b border-gray-200 hover:bg-gray-50 ${
                    isQualified ? 'bg-green-50' : ''
                  }`}
                >
                  <td className="px-4 py-3 text-sm font-medium text-gray-700">{index + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{team?.flag}</span>
                      <span className="text-sm font-medium text-gray-800">{team?.name}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.played}</td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.won}</td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.drawn}</td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.lost}</td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.goalsFor}</td>
                  <td className="px-2 py-3 text-center text-sm text-gray-700">{standing.goalsAgainst}</td>
                  <td className={`px-2 py-3 text-center text-sm font-medium ${
                    standing.goalDifference > 0 ? 'text-green-600' :
                    standing.goalDifference < 0 ? 'text-red-600' : 'text-gray-700'
                  }`}>
                    {standing.goalDifference > 0 ? '+' : ''}{standing.goalDifference}
                  </td>
                  <td className="px-4 py-3 text-center text-sm font-bold text-wc-primary">
                    {standing.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center space-x-4 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-50 border border-green-200 rounded"></div>
            <span>Qualified</span>
          </div>
        </div>
      </div>
    </div>
  );
};
