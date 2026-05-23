import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { civilizations } from '../data/seedData';
import './CivilizationSelection.css';

// Egypt Scene Component
const EgyptScene = () => (
  <svg viewBox="0 0 400 200" className="civilization-scene">
    {/* Sky */}
    <rect x="0" y="0" width="400" height="200" fill="#87CEEB" />

    {/* Sun */}
    <circle cx="350" cy="40" r="30" fill="#FFD700" opacity="0.8" />

    {/* Desert ground */}
    <path d="M0 150 Q100 140 200 150 Q300 160 400 150 L400 200 L0 200 Z" fill="#D4A574" />
    <path d="M0 160 Q100 155 200 165 Q300 175 400 160 L400 200 L0 200 Z" fill="#C4956A" />

    {/* Great Pyramid */}
    <polygon points="200 50 80 150 320 150" fill="#DEB887" />
    <polygon points="200 50 320 150 320 160 200 60 80 160 80 150" fill="#C9A86C" />

    {/* Smaller pyramids */}
    <polygon points="100 90 60 150 140 150" fill="#DEB887" />
    <polygon points="100 90 140 150 140 155 100 95 60 155 60 150" fill="#C9A86C" />

    {/* Palm trees */}
    <rect x="45" y="130" width="4" height="20" fill="#8B4513" />
    <ellipse cx="47" cy="125" rx="12" ry="8" fill="#228B22" />

    <rect x="355" y="130" width="4" height="20" fill="#8B4513" />
    <ellipse cx="357" cy="125" rx="12" ry="8" fill="#228B22" />

    {/* Nile River */}
    <path d="M0 175 Q80 165 150 175 Q220 185 300 175 Q350 170 400 180"
          fill="none" stroke="#4A90D9" strokeWidth="15" strokeLinecap="round" />

    {/* Boat */}
    <path d="M180 170 Q190 165 200 170 Q190 175 180 170" fill="#8B4513" />
  </svg>
);

// Rome Scene Component
const RomeScene = () => (
  <svg viewBox="0 0 400 200" className="civilization-scene">
    {/* Sky */}
    <rect x="0" y="0" width="400" height="200" fill="#87CEEB" />

    {/* Sun */}
    <circle cx="50" cy="40" r="25" fill="#FFD700" opacity="0.8" />

    {/* Ground */}
    <rect x="0" y="160" width="400" height="40" fill="#8B7355" />

    {/* Roman Road */}
    <rect x="150" y="150" width="100" height="30" fill="#696969" />
    <line x1="155" y1="155" x2="155" y2="175" stroke="#808080" strokeWidth="8" />
    <line x1="175" y1="155" x2="175" y2="175" stroke="#808080" strokeWidth="8" />
    <line x1="195" y1="155" x2="195" y2="175" stroke="#808080" strokeWidth="8" />
    <line x1="215" y1="155" x2="215" y2="175" stroke="#808080" strokeWidth="8" />
    <line x1="235" y1="155" x2="235" y2="175" stroke="#808080" strokeWidth="8" />

    {/* Colosseum */}
    <ellipse cx="200" cy="120" rx="80" ry="40" fill="#D2B48C" />
    <ellipse cx="200" cy="120" rx="70" ry="30" fill="#2d2d44" />
    <rect x="140" y="80" width="120" height="60" fill="#D2B48C" />
    <ellipse cx="200" cy="80" rx="60" ry="20" fill="#C9A86C" />
    {/* Arches */}
    <path d="M150 140 Q160 130 170 140" fill="none" stroke="#8B7355" strokeWidth="6" />
    <path d="M180 140 Q190 130 200 140" fill="none" stroke="#8B7355" strokeWidth="6" />
    <path d="M210 140 Q220 130 230 140" fill="none" stroke="#8B7355" strokeWidth="6" />

    {/* Roman Columns */}
    <rect x="50" y="100" width="12" height="60" fill="#E8DCCA" />
    <rect x="45" y="95" width="22" height="8" fill="#E8DCCA" />
    <rect x="45" y="155" width="22" height="8" fill="#E8DCCA" />

    <rect x="340" y="100" width="12" height="60" fill="#E8DCCA" />
    <rect x="335" y="95" width="22" height="8" fill="#E8DCCA" />
    <rect x="335" y="155" width="22" height="8" fill="#E8DCCA" />

    {/* Aqueduct in background */}
    <g opacity="0.5">
      <rect x="300" y="50" width="6" height="60" fill="#E8DCCA" />
      <rect x="320" y="50" width="6" height="60" fill="#E8DCCA" />
      <rect x="340" y="50" width="6" height="60" fill="#E8DCCA" />
      <rect x="295" y="45" width="56" height="8" fill="#E8DCCA" />
      <rect x="295" y="105" width="56" height="8" fill="#E8DCCA" />
    </g>
  </svg>
);

// Maya Scene Component
const MayaScene = () => (
  <svg viewBox="0 0 400 200" className="civilization-scene">
    {/* Sky */}
    <rect x="0" y="0" width="400" height="200" fill="#87CEEB" />

    {/* Sun */}
    <circle cx="200" cy="35" r="25" fill="#FFD700" opacity="0.9" />

    {/* Jungle background */}
    <ellipse cx="50" cy="100" rx="60" ry="80" fill="#228B22" opacity="0.4" />
    <ellipse cx="350" cy="100" rx="60" ry="80" fill="#228B22" opacity="0.4" />

    {/* Ground/Jungle */}
    <rect x="0" y="150" width="400" height="50" fill="#228B22" />
    <ellipse cx="100" cy="155" rx="80" ry="20" fill="#2E8B57" />
    <ellipse cx="300" cy="160" rx="100" ry="25" fill="#2E8B57" />

    {/* Main Temple Pyramid */}
    <polygon points="200 40 120 150 280 150" fill="#8B7355" />
    <rect x="180" y="120" width="40" height="30" fill="#6B4423" />
    {/* Temple top */}
    <polygon points="200 40 180 60 220 60" fill="#A0522D" />

    {/* Temple decorations */}
    <rect x="175" y="70" width="50" height="8" fill="#6B4423" />
    <rect x="170" y="85" width="60" height="5" fill="#6B4423" />

    {/* Steps */}
    <line x1="200" y1="150" x2="200" y2="40" stroke="#A0522D" strokeWidth="2" />

    {/* Smaller temple */}
    <polygon points="80 100 50 150 110 150" fill="#8B7355" />
    <rect x="70" y="120" width="20" height="30" fill="#6B4423" />

    {/* Observatory Tower */}
    <rect x="310" y="80" width="40" height="70" fill="#8B7355" />
    <polygon points="330 60 300 90 360 90" fill="#A0522D" />
    <circle cx="330" cy="75" r="12" fill="#2d2d44" />

    {/* Palm trees */}
    <rect x="25" y="130" width="4" height="25" fill="#8B4513" />
    <ellipse cx="27" cy="125" rx="15" ry="10" fill="#228B22" />

    <rect x="375" y="130" width="4" height="25" fill="#8B4513" />
    <ellipse cx="377" cy="125" rx="15" ry="10" fill="#228B22" />

    {/* Vines */}
    <path d="M40 80 Q45 100 40 120" fill="none" stroke="#2E8B57" strokeWidth="2" />
    <path d="M360 90 Q365 110 360 130" fill="none" stroke="#2E8B57" strokeWidth="2" />
  </svg>
);

// Locked Portal Component
const LockedPortal = ({ name }: { name: string }) => (
  <div className="portal-card locked">
    <div className="portal-icon locked">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </div>
    <h3>{name}</h3>
    <p className="portal-period">Coming Soon</p>
    <div className="locked-overlay">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 15V17M6 21C3.79 21 2 19.21 2 17C2 14.79 3.79 13 6 13C8.21 13 10 14.79 10 17C10 19.21 8.21 21 6 21M18 21C15.79 21 14 19.21 14 17C14 14.79 15.79 13 18 13C20.21 13 22 14.79 22 17C22 19.21 20.21 21 18 21" />
      </svg>
      <span>Complete previous civilizations to unlock</span>
    </div>
  </div>
);

export default function CivilizationSelection() {
  const navigate = useNavigate();
  const { state, getCivilizationProgress, getMissionsByCivilization } = useGame();

  const scenes: Record<string, React.ReactNode> = {
    egypt: <EgyptScene />,
    rome: <RomeScene />,
    maya: <MayaScene />
  };

  const handlePortalClick = (civId: string) => {
    navigate(`/civilization/${civId}`);
  };

  return (
    <div className="civilization-selection">
      <header className="selection-header">
        <button className="btn-back" onClick={() => navigate('/time-hub')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1>Choose Your Destination</h1>
        <div className="header-spacer" />
      </header>

      <main className="selection-content">
        <p className="selection-intro">
          Where in history do you want to travel? Choose a civilization to explore!
        </p>

        <div className="portals-grid">
          {civilizations.map(civ => {
            const progress = getCivilizationProgress(civ.id);
            const missions = getMissionsByCivilization(civ.id);

            return (
              <div key={civ.id} className="portal-wrapper">
                <div className="portal-scene">
                  {scenes[civ.id]}
                </div>
                <button
                  className="portal-card"
                  onClick={() => handlePortalClick(civ.id)}
                  style={{ '--portal-color': civ.color } as React.CSSProperties}
                >
                  <div className="portal-icon">
                    {civ.icon === 'pyramid' && (
                      <svg viewBox="0 0 48 48" fill="currentColor">
                        <path d="M24 4L4 44h40L24 4zm0 8l12 28H12l12-28z" />
                      </svg>
                    )}
                    {civ.icon === 'column' && (
                      <svg viewBox="0 0 48 48" fill="currentColor">
                        <path d="M8 8h32v4H8zM10 12h28v32h-6V18h-4v26h-8V18h-4v26h-6V12zM10 44h28v4H10z" />
                      </svg>
                    )}
                    {civ.icon === 'calendar' && (
                      <svg viewBox="0 0 48 48" fill="currentColor">
                        <path d="M8 4h32v6H8zM12 10h24v36H12zM16 18h4v4h-4zM28 18h4v4h-4zM16 26h4v4h-4zM28 26h4v4h-4zM16 34h4v4h-4z" />
                      </svg>
                    )}
                  </div>
                  <h3>{civ.name}</h3>
                  <p className="portal-period">{civ.time_period_label}</p>
                  <p className="portal-description">{civ.description}</p>
                  <div className="portal-progress">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${(progress.completed / progress.total) * 100}%` }}
                      />
                    </div>
                    <span>{progress.completed}/{progress.total} Missions Complete</span>
                  </div>
                  <div className="portal-missions-preview">
                    {missions.map((m, i) => (
                      <span key={m.id} className={`mission-dot ${state.timelineCards.includes(`card-${m.id}`) ? 'completed' : ''}`}>
                        {i + 1}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            );
          })}

          {/* Future Civilizations - Locked */}
          <div className="portal-wrapper locked-wrapper">
            <div className="portal-scene grayscale">
              <svg viewBox="0 0 400 200" className="civilization-scene">
                <rect x="0" y="0" width="400" height="200" fill="#4a5568" />
                <text x="200" y="100" textAnchor="middle" fill="#718096" fontSize="14">Coming Soon</text>
              </svg>
            </div>
            <LockedPortal name="Ancient Greece" />
          </div>

          <div className="portal-wrapper locked-wrapper">
            <div className="portal-scene grayscale">
              <svg viewBox="0 0 400 200" className="civilization-scene">
                <rect x="0" y="0" width="400" height="200" fill="#4a5568" />
                <text x="200" y="100" textAnchor="middle" fill="#718096" fontSize="14">Coming Soon</text>
              </svg>
            </div>
            <LockedPortal name="Ancient China" />
          </div>
        </div>
      </main>
    </div>
  );
}