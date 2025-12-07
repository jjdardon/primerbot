import { useEffect, useState } from 'react';
import { useTournamentStore } from './store/tournamentStore';
import { ModeSwitch } from './components/ModeSwitch';
import { GroupStage } from './components/GroupStage';

function App() {
  const { lockPastMatches } = useTournamentStore();
  const [selectedTab, setSelectedTab] = useState<'groups' | 'knockout'>('groups');

  const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

  useEffect(() => {
    // Lock past matches on mount
    lockPastMatches();

    // Set up interval to check and lock matches every minute
    const interval = setInterval(() => {
      lockPastMatches();
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [lockPastMatches]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-wc-primary via-purple-700 to-wc-accent text-white shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center space-x-4">
            <span className="text-5xl">⚽</span>
            <div>
              <h1 className="text-4xl font-bold">World Cup 2026</h1>
              <p className="text-lg opacity-90">Tournament Simulator</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Mode Switcher */}
        <ModeSwitch />

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setSelectedTab('groups')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                selectedTab === 'groups'
                  ? 'text-wc-primary border-b-4 border-wc-primary bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              Group Stage
            </button>
            <button
              onClick={() => setSelectedTab('knockout')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                selectedTab === 'knockout'
                  ? 'text-wc-primary border-b-4 border-wc-primary bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              Knockout Stage
            </button>
          </div>
        </div>

        {/* Content */}
        {selectedTab === 'groups' ? (
          <div className="space-y-8">
            {groups.map((group) => (
              <GroupStage key={group} group={group} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Knockout Stage</h2>
            <p className="text-gray-600">
              The knockout bracket will be generated automatically based on group stage results.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Complete the group stage matches to see the knockout bracket.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-75">
            World Cup 2026 Simulator • USA 🇺🇸 • Canada 🇨🇦 • Mexico 🇲🇽
          </p>
          <p className="text-xs opacity-50 mt-2">
            Note: Team assignments are placeholders until official qualifications are complete
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
