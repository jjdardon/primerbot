import { useTournamentStore } from '../store/tournamentStore';
import { MatchCard } from './MatchCard';
import { StandingsTable } from './StandingsTable';

interface GroupStageProps {
  group: string;
}

export const GroupStage = ({ group }: GroupStageProps) => {
  const { getMatchesByGroup } = useTournamentStore();
  const matches = getMatchesByGroup(group);

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-wc-primary to-wc-secondary text-white px-6 py-4 rounded-t-lg">
        <h2 className="text-2xl font-bold">Group {group}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-b-lg">
        {/* Matches */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Matches</h3>
          <div className="space-y-2">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        {/* Standings */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Standings</h3>
          <StandingsTable group={group} />
        </div>
      </div>
    </div>
  );
};
