import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import {
  WelcomeScreen,
  TimeHub,
  CivilizationSelection,
  CivilizationMap,
  MissionBriefing,
  ExplorationScene,
  MiniGameScreen,
  QuizScreen,
  RewardScreen,
  ArtifactMuseum,
  Timeline,
  ParentDashboard,
  SettingsScreen
} from './screens';
import './App.css';

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <div className="app">
          <Routes>
            {/* Main Screens */}
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/time-hub" element={<TimeHub />} />
            <Route path="/civilizations" element={<CivilizationSelection />} />
            <Route path="/civilization/:civId" element={<CivilizationMap />} />
            <Route path="/artifact-museum" element={<ArtifactMuseum />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/my-badges" element={<ArtifactMuseum />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/parent-dashboard" element={<ParentDashboard />} />

            {/* Mission Flow */}
            <Route path="/mission/:missionId" element={<MissionBriefing />} />
            <Route path="/mission/:missionId/explore" element={<ExplorationScene />} />
            <Route path="/mission/:missionId/minigame" element={<MiniGameScreen />} />
            <Route path="/mission/:missionId/delivery" element={<ExplorationScene />} />
            <Route path="/mission/:missionId/quiz" element={<QuizScreen />} />
            <Route path="/mission/:missionId/reward" element={<RewardScreen />} />
          </Routes>
        </div>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;