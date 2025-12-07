import { useTournamentStore } from '../store/tournamentStore';

export const ModeSwitch = () => {
  const { mode, setMode, resetSimulation } = useTournamentStore();

  const handleModeChange = (newMode: 'real' | 'simulation') => {
    setMode(newMode);
    if (newMode === 'simulation') {
      resetSimulation();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Tournament Mode</h2>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Real Mode Button */}
        <button
          onClick={() => handleModeChange('real')}
          className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
            mode === 'real'
              ? 'bg-wc-primary text-white shadow-lg scale-105'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="text-2xl">📡</span>
            <div className="text-left">
              <div className="text-lg">Real Mode</div>
              <div className="text-xs opacity-75">Live tournament data</div>
            </div>
          </div>
        </button>

        {/* Simulation Mode Button */}
        <button
          onClick={() => handleModeChange('simulation')}
          className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
            mode === 'simulation'
              ? 'bg-wc-accent text-white shadow-lg scale-105'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="text-2xl">🎮</span>
            <div className="text-left">
              <div className="text-lg">Simulation Mode</div>
              <div className="text-xs opacity-75">Predict match outcomes</div>
            </div>
          </div>
        </button>
      </div>

      {/* Mode Description */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        {mode === 'real' ? (
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-2">📡 Real Mode Active</p>
            <p>
              View the current state of World Cup 2026. Scores and results will be automatically
              updated from the API (placeholder - API integration pending). Past matches are locked
              and cannot be modified.
            </p>
          </div>
        ) : (
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-2">🎮 Simulation Mode Active</p>
            <p>
              Enter your predicted scores for matches. The tournament table will automatically
              update based on your predictions. Past matches (marked with 🔒) cannot be changed,
              but you can simulate all future matches.
            </p>
          </div>
        )}
      </div>

      {mode === 'simulation' && (
        <div className="mt-4">
          <button
            onClick={resetSimulation}
            className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
          >
            Reset All Simulated Scores
          </button>
        </div>
      )}
    </div>
  );
};
