import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { learningObjects } from '../data/seedData';
import './CivilizationMap.css';

// Scene Components for Each Civilization
const EgyptMapScene = ({ onLocationClick, activeLocation, completedLocations }: any) => {
  const locations = [
    { id: 'nile', name: 'Nile River', x: 15, y: 65, mission: 'egypt-3' },
    { id: 'pyramid', name: 'Pyramid Site', x: 50, y: 30, mission: 'egypt-2' },
    { id: 'scribe', name: 'Scribe School', x: 80, y: 55, mission: 'egypt-1' },
  ];

  return (
    <svg viewBox="0 0 400 300" className="map-scene">
      {/* Sky */}
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />

      {/* Sun */}
      <circle cx="350" cy="40" r="30" fill="#FFD700" opacity="0.8" />

      {/* Desert layers */}
      <path d="M0 200 Q100 190 200 200 Q300 210 400 200 L400 300 L0 300 Z" fill="#D4A574" />
      <path d="M0 220 Q100 215 200 225 Q300 235 400 220 L400 300 L0 300 Z" fill="#C4956A" />
      <path d="M0 250 Q100 245 200 255 Q300 265 400 250 L400 300 L0 300 Z" fill="#B4856A" />

      {/* Palm trees */}
      <g transform="translate(60, 230)">
        <rect x="0" y="0" width="4" height="30" fill="#8B4513" />
        <ellipse cx="2" cy="-5" rx="15" ry="10" fill="#228B22" />
        <ellipse cx="-8" cy="0" rx="10" ry="7" fill="#2E8B57" />
        <ellipse cx="12" cy="0" rx="10" ry="7" fill="#2E8B57" />
      </g>

      <g transform="translate(340, 235)">
        <rect x="0" y="0" width="4" height="30" fill="#8B4513" />
        <ellipse cx="2" cy="-5" rx="15" ry="10" fill="#228B22" />
        <ellipse cx="-8" cy="0" rx="10" ry="7" fill="#2E8B57" />
        <ellipse cx="12" cy="0" rx="10" ry="7" fill="#2E8B57" />
      </g>

      {/* Great Pyramid */}
      <polygon points="200 80 100 200 300 200" fill="#DEB887" />
      <polygon points="200 80 300 200 300 210 200 90 100 210 100 200" fill="#C9A86C" />

      {/* Nile River */}
      <path d="M0 250 Q50 240 100 250 Q150 260 200 250 Q250 240 300 250 Q350 260 400 250"
            fill="none" stroke="#4A90D9" strokeWidth="20" strokeLinecap="round" />

      {/* Scribe School Building */}
      <rect x="290" y="170" width="50" height="30" fill="#D2B48C" />
      <polygon points="290 170 315 150 340 170" fill="#8B4513" />
      <rect x="305" y="185" width="15" height="15" fill="#4a3728" />

      {/* Location Markers */}
      {locations.map(loc => (
        <g key={loc.id} transform={`translate(${loc.x * 4}, ${loc.y * 3})`}>
          <circle
            r="18"
            fill={completedLocations.includes(loc.mission) ? '#22c55e' : '#c084fc'}
            opacity="0.9"
            onClick={() => onLocationClick(loc)}
            style={{ cursor: 'pointer' }}
          />
          <circle r="14" fill="white" />
          <text textAnchor="middle" dy="5" fontSize="12" fill="#1e1e2e">
            {completedLocations.includes(loc.mission) ? '✓' : '?'}
          </text>
        </g>
      ))}
    </svg>
  );
};

const RomeMapScene = ({ onLocationClick, activeLocation, completedLocations }: any) => {
  const locations = [
    { id: 'forum', name: 'Forum', x: 20, y: 50, mission: 'rome-1' },
    { id: 'aqueduct', name: 'Aqueduct', x: 70, y: 30, mission: 'rome-2' },
    { id: 'market', name: 'Market', x: 50, y: 70, mission: 'rome-3' },
  ];

  return (
    <svg viewBox="0 0 400 300" className="map-scene">
      {/* Sky */}
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />

      {/* Sun */}
      <circle cx="50" cy="40" r="25" fill="#FFD700" opacity="0.8" />

      {/* Ground */}
      <rect x="0" y="200" width="400" height="100" fill="#8B7355" />

      {/* Roman Road */}
      <rect x="0" y="180" width="400" height="25" fill="#696969" />
      <line x1="0" y1="185" x2="400" y2="185" stroke="#808080" strokeWidth="2" strokeDasharray="10,5" />
      <line x1="0" y1="200" x2="400" y2="200" stroke="#808080" strokeWidth="2" strokeDasharray="10,5" />

      {/* Colosseum */}
      <ellipse cx="200" cy="160" rx="90" ry="45" fill="#D2B48C" />
      <ellipse cx="200" cy="160" rx="75" ry="35" fill="#2d2d44" />
      <rect x="130" y="110" width="140" height="70" fill="#D2B48C" />
      <ellipse cx="200" cy="110" rx="70" ry="25" fill="#C9A86C" />

      {/* Aqueduct */}
      <g transform="translate(280, 40)">
        <rect x="0" y="30" width="8" height="80" fill="#E8DCCA" />
        <rect x="25" y="30" width="8" height="80" fill="#E8DCCA" />
        <rect x="50" y="30" width="8" height="80" fill="#E8DCCA" />
        <rect x="-5" y="25" width="68" height="10" fill="#E8DCCA" />
        <rect x="-5" y="105" width="68" height="10" fill="#E8DCCA" />
        <path d="M-5 30 Q30 20 63 30" fill="none" stroke="#E8DCCA" strokeWidth="8" />
      </g>

      {/* Forum Building */}
      <rect x="50" y="150" width="60" height="50" fill="#E8DCCA" />
      <rect x="55" y="140" width="50" height="12" fill="#D2B48C" />
      <rect x="70" y="165" width="20" height="35" fill="#4a3728" />

      {/* Market Stalls */}
      <rect x="180" y="220" width="30" height="25" fill="#8B4513" />
      <polygon points="180 220 195 210 210 220" fill="#A0522D" />
      <rect x="220" y="225" width="25" height="20" fill="#8B4513" />
      <polygon points="220 225 232 217 245 225" fill="#A0522D" />

      {/* Location Markers */}
      {locations.map(loc => (
        <g key={loc.id} transform={`translate(${loc.x * 4}, ${loc.y * 3})`}>
          <circle
            r="18"
            fill={completedLocations.includes(loc.mission) ? '#22c55e' : '#c084fc'}
            opacity="0.9"
            onClick={() => onLocationClick(loc)}
            style={{ cursor: 'pointer' }}
          />
          <circle r="14" fill="white" />
          <text textAnchor="middle" dy="5" fontSize="12" fill="#1e1e2e">
            {completedLocations.includes(loc.mission) ? '✓' : '?'}
          </text>
        </g>
      ))}
    </svg>
  );
};

const MayaMapScene = ({ onLocationClick, activeLocation, completedLocations }: any) => {
  const locations = [
    { id: 'temple', name: 'Temple Plaza', x: 25, y: 40, mission: 'maya-1' },
    { id: 'farming', name: 'Farming Field', x: 60, y: 70, mission: 'maya-2' },
    { id: 'scribe', name: 'Scribe Hut', x: 80, y: 45, mission: 'maya-3' },
  ];

  return (
    <svg viewBox="0 0 400 300" className="map-scene">
      {/* Sky */}
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />

      {/* Sun */}
      <circle cx="200" cy="35" r="25" fill="#FFD700" opacity="0.9" />

      {/* Jungle Background */}
      <ellipse cx="0" cy="80" rx="80" ry="100" fill="#228B22" opacity="0.5" />
      <ellipse cx="400" cy="80" rx="80" ry="100" fill="#228B22" opacity="0.5" />
      <ellipse cx="100" cy="50" rx="60" ry="80" fill="#2E8B57" opacity="0.4" />
      <ellipse cx="320" cy="60" rx="70" ry="90" fill="#2E8B57" opacity="0.4" />

      {/* Ground/Jungle */}
      <rect x="0" y="200" width="400" height="100" fill="#228B22" />
      <ellipse cx="100" cy="210" rx="100" ry="25" fill="#2E8B57" />
      <ellipse cx="300" cy="215" rx="120" ry="30" fill="#2E8B57" />

      {/* Main Temple */}
      <polygon points="100 100 40 200 160 200" fill="#8B7355" />
      <rect x="85" y="160" width="30" height="40" fill="#6B4423" />
      <polygon points="100 100 75 125 125 125" fill="#A0522D" />

      {/* Temple decorations */}
      <rect x="75" y="130" width="50" height="6" fill="#6B4423" />
      <rect x="70" y="145" width="60" height="4" fill="#6B4423" />

      {/* Secondary Temple */}
      <polygon points="300 130 260 200 340 200" fill="#8B7355" />
      <rect x="288" y="170" width="24" height="30" fill="#6B4423" />

      {/* Observatory */}
      <rect x="350" y="110" width="35" height="60" fill="#8B7355" />
      <polygon points="367 90 340 120 395 120" fill="#A0522D" />
      <circle cx="367" cy="105" r="10" fill="#2d2d44" />

      {/* Scribe Hut */}
      <rect x="300" y="160" width="40" height="30" fill="#8B7355" />
      <polygon points="300 160 320 145 340 160" fill="#6B4423" />
      <rect x="315" y="175" width="10" height="15" fill="#4a3728" />

      {/* Farming Field */}
      <rect x="200" y="230" width="80" height="40" fill="#8B4513" />
      <line x1="210" y1="235" x2="210" y2="265" stroke="#228B22" strokeWidth="3" />
      <line x1="225" y1="235" x2="225" y2="265" stroke="#228B22" strokeWidth="3" />
      <line x1="240" y1="235" x2="240" y2="265" stroke="#228B22" strokeWidth="3" />
      <line x1="255" y1="235" x2="255" y2="265" stroke="#228B22" strokeWidth="3" />
      <line x1="270" y1="235" x2="270" y2="265" stroke="#228B22" strokeWidth="3" />

      {/* Palm trees */}
      <g transform="translate(30, 210)">
        <rect x="0" y="0" width="5" height="35" fill="#8B4513" />
        <ellipse cx="2" cy="-8" rx="18" ry="12" fill="#228B22" />
      </g>

      <g transform="translate(375, 215)">
        <rect x="0" y="0" width="5" height="35" fill="#8B4513" />
        <ellipse cx="2" cy="-8" rx="18" ry="12" fill="#228B22" />
      </g>

      {/* Location Markers */}
      {locations.map(loc => (
        <g key={loc.id} transform={`translate(${loc.x * 4}, ${loc.y * 3})`}>
          <circle
            r="18"
            fill={completedLocations.includes(loc.mission) ? '#22c55e' : '#c084fc'}
            opacity="0.9"
            onClick={() => onLocationClick(loc)}
            style={{ cursor: 'pointer' }}
          />
          <circle r="14" fill="white" />
          <text textAnchor="middle" dy="5" fontSize="12" fill="#1e1e2e">
            {completedLocations.includes(loc.mission) ? '✓' : '?'}
          </text>
        </g>
      ))}
    </svg>
  );
};

export default function CivilizationMap() {
  const navigate = useNavigate();
  const { civId } = useParams<{ civId: string }>();
  const { state, getCivilizationProgress, getMissionsByCivilization, isMissionUnlocked } = useGame();

  const civData: Record<string, any> = {
    egypt: {
      name: 'Ancient Egypt',
      color: '#D4A574',
      Scene: EgyptMapScene
    },
    rome: {
      name: 'Ancient Rome',
      color: '#8B4513',
      Scene: RomeMapScene
    },
    maya: {
      name: 'Mayan Civilization',
      color: '#228B22',
      Scene: MayaMapScene
    }
  };

  const civ = civData[civId || 'egypt'];
  if (!civ) {
    navigate('/civilizations');
    return null;
  }

  const progress = getCivilizationProgress(civId || 'egypt');
  const missions = getMissionsByCivilization(civId || 'egypt');

  const completedLocations = missions
    .filter(m => state.timelineCards.includes(`card-${m.id}`))
    .map(m => m.id);

  const handleLocationClick = (location: any) => {
    if (isMissionUnlocked(location.mission)) {
      navigate(`/mission/${location.mission}`);
    } else {
      // Show toast or message that mission is locked
      alert(`Complete the previous mission to unlock "${location.name}"!`);
    }
  };

  const SceneComponent = civ.Scene;

  return (
    <div className="civilization-map">
      <header className="map-header" style={{ '--civ-color': civ.color } as React.CSSProperties}>
        <button className="btn-back" onClick={() => navigate('/civilizations')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="header-info">
          <h1>{civ.name}</h1>
          <span className="progress-text">{progress.completed}/{progress.total} Missions</span>
        </div>

        <button className="btn-info" onClick={() => navigate(`/civilization/${civId}/info`)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </button>
      </header>

      <main className="map-content">
        <div className="map-container" style={{ '--civ-color': civ.color } as React.CSSProperties}>
          <SceneComponent
            onLocationClick={handleLocationClick}
            activeLocation={null}
            completedLocations={completedLocations}
          />
        </div>

        <div className="missions-list">
          <h2>Available Missions</h2>
          <div className="missions-cards">
            {missions.map((mission, index) => {
              const isCompleted = state.timelineCards.includes(`card-${mission.id}`);
              const isUnlocked = isMissionUnlocked(mission.id);

              return (
                <button
                  key={mission.id}
                  className={`mission-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`}
                  onClick={() => isUnlocked && navigate(`/mission/${mission.id}`)}
                  disabled={!isUnlocked}
                >
                  <div className="mission-number">{index + 1}</div>
                  <div className="mission-info">
                    <h3>{mission.title}</h3>
                    <p>{mission.location}</p>
                  </div>
                  <div className="mission-status">
                    {isCompleted && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                    {!isCompleted && isUnlocked && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    )}
                    {!isUnlocked && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-dot active" />
            <span>Available</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot completed" />
            <span>Completed</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot locked" />
            <span>Locked</span>
          </div>
        </div>
      </main>
    </div>
  );
}