# ⚽ World Cup 2026 Simulator

A modern, interactive web application to simulate and track the FIFA World Cup 2026 tournament fixtures. Built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

### 📡 Real Mode
- View the current state of World Cup 2026 matches
- Automatic updates from API (integration ready)
- Past matches are locked and cannot be modified
- Real-time tournament progression

### 🎮 Simulation Mode
- Predict match outcomes by entering scores
- Automatic table calculations based on your predictions
- Group standings update in real-time
- Past matches remain locked (cannot be changed)
- Simulate future matches to predict tournament outcomes

## 🏆 Tournament Format

World Cup 2026 will be the first to feature 48 teams:
- **12 Groups** of 4 teams each (Groups A-L)
- **Group Stage**: Each team plays 3 matches (round-robin)
- **Knockout Stage**: Top 2 teams from each group advance to Round of 32
- Hosted by 🇺🇸 USA, 🇨🇦 Canada, and 🇲🇽 Mexico

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (specified in `.nvmrc`)
- npm or yarn

### Installation

```bash
# Use the correct Node version
nvm use

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Linting**: ESLint

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── MatchCard.tsx   # Individual match display
│   ├── StandingsTable.tsx  # Group standings
│   ├── GroupStage.tsx  # Complete group view
│   └── ModeSwitch.tsx  # Mode selection component
├── data/               # Tournament data
│   └── worldCup2026.ts # Teams, groups, fixtures
├── store/              # State management
│   └── tournamentStore.ts  # Zustand store
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   └── dateUtils.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🎯 How It Works

### Mode Switching
Toggle between **Real Mode** and **Simulation Mode** using the mode switcher at the top of the page.

### Entering Scores (Simulation Mode)
1. Click on a match score input field
2. Enter the predicted score (0 or higher)
3. Tab or click away to save
4. Watch the standings update automatically!

### Locked Matches
- Matches are automatically locked based on their scheduled date
- Locked matches show a 🔒 icon
- In Real Mode, all past matches are read-only
- In Simulation Mode, only past matches are locked

### Group Standings
- **P**: Played
- **W**: Won
- **D**: Drawn
- **L**: Lost
- **GF**: Goals For
- **GA**: Goals Against
- **GD**: Goal Difference
- **Pts**: Points

Points are awarded as follows:
- Win: 3 points
- Draw: 1 point
- Loss: 0 points

## 🔌 API Integration

The application is designed to integrate with a World Cup API for real-time match data. To connect your API:

1. Create a service file in `src/services/api.ts`
2. Implement fetch functions for matches and scores
3. Update the `useTournamentStore` to fetch data in Real Mode
4. Consider using a polling interval or WebSocket for live updates

Example API structure needed:
```typescript
interface APIMatch {
  id: string;
  home_team: string;
  away_team: string;
  home_score: number | null;
  away_score: number | null;
  date: string;
  status: 'scheduled' | 'live' | 'finished';
}
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  'wc-primary': '#4A1D96',    // Purple
  'wc-secondary': '#FF6B35',  // Orange
  'wc-accent': '#00A8E8',     // Blue
}
```

### Teams
Update `src/data/worldCup2026.ts` once official qualifications are complete. Currently includes placeholder teams (TBD) and confirmed host nations.

## 📝 Future Enhancements

- [ ] Knockout bracket visualization
- [ ] Match predictions using AI/ML
- [ ] Historical data comparison
- [ ] Share simulation results
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Player statistics integration

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📄 License

UNLICENSED - Personal project

## 🙏 Acknowledgments

- FIFA for the World Cup tournament format
- Host nations: USA 🇺🇸, Canada 🇨🇦, Mexico 🇲🇽
- All the amazing football fans worldwide!

---

**Note**: Team assignments are placeholders until official World Cup 2026 qualifications are complete. The tournament is scheduled for June-July 2026.
