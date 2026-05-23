import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './MissionScreen.css';

// Mission Briefing Screen
export function MissionBriefing() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const { getMissionById, dispatch, state } = useGame();

  const mission = getMissionById(missionId || '');
  const civColor = mission?.civilization_id === 'egypt' ? '#D4A574' :
                    mission?.civilization_id === 'rome' ? '#8B4513' : '#228B22';

  if (!mission) {
    return (
      <div className="mission-screen">
        <div className="error-message">
          <h2>Mission Not Found</h2>
          <button onClick={() => navigate('/civilizations')}>Return to Civilizations</button>
        </div>
      </div>
    );
  }

  const handleStartMission = () => {
    dispatch({ type: 'SELECT_MISSION', payload: mission });
    navigate(`/mission/${missionId}/explore`);
  };

  return (
    <div className="mission-screen">
      <header className="mission-header" style={{ '--civ-color': civColor } as React.CSSProperties}>
        <button className="btn-back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="mission-tag">Mission Briefing</span>
        <div className="header-spacer" />
      </header>

      <main className="mission-content">
        <div className="briefing-card">
          <div className="briefing-badge" style={{ background: civColor }}>
            <span>{mission.order_num}</span>
          </div>

          <h1>{mission.title}</h1>
          <p className="briefing-description">{mission.description}</p>

          <div className="briefing-details">
            <div className="detail-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <div className="detail-text">
                <span className="detail-label">Item to Deliver</span>
                <span className="detail-value">{mission.delivery_item}</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="detail-text">
                <span className="detail-label">Deliver To</span>
                <span className="detail-value">{mission.recipient_name}</span>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="detail-text">
                <span className="detail-label">Location</span>
                <span className="detail-value">{mission.location}</span>
              </div>
            </div>
          </div>

          <div className="learning-goal">
            <h3>Learning Goal</h3>
            <p>{mission.learning_goal}</p>
          </div>

          <div className="mission-time">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Estimated time: {mission.estimated_minutes} minutes</span>
          </div>
        </div>

        <button className="btn-start-mission" onClick={handleStartMission}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Start Mission
        </button>
      </main>
    </div>
  );
}

// Exploration Scene Screen
export function ExplorationScene() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const { getMissionById, state, dispatch, getQuizzesByMission } = useGame();
  const [showFactModal, setShowFactModal] = useState(false);
  const [currentFact, setCurrentFact] = useState<{ name: string; fact: string } | null>(null);
  const [collectedItems, setCollectedItems] = useState<string[]>([]);

  const mission = getMissionById(missionId || '');

  if (!mission) {
    navigate('/civilizations');
    return null;
  }

  const civColor = mission.civilization_id === 'egypt' ? '#D4A574' :
                  mission.civilization_id === 'rome' ? '#8B4513' : '#228B22';

  // Learning objects based on civilization
  const learningObjects = getLearningObjects(mission.civilization_id);

  const handleTapObject = (obj: any) => {
    setCurrentFact(obj);
    setShowFactModal(true);
    if (!collectedItems.includes(obj.id)) {
      setCollectedItems([...collectedItems, obj.id]);
    }
  };

  const handleContinue = () => {
    navigate(`/mission/${missionId}/minigame`);
  };

  return (
    <div className="mission-screen exploration">
      <header className="mission-header" style={{ '--civ-color': civColor } as React.CSSProperties}>
        <div className="mission-progress">
          <span>Step 1 of 4</span>
          <div className="progress-dots">
            <div className="dot active" />
            <div className="dot" />
            <div className="dot" />
            <div className="dot" />
          </div>
        </div>
        <h2>{mission.title}</h2>
        <div className="collected-count">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
          <span>{collectedItems.length}/{learningObjects.length}</span>
        </div>
      </header>

      <main className="exploration-content">
        <div className="scene-container" style={{ '--civ-color': civColor } as React.CSSProperties}>
          {/* Dynamic scene based on civilization */}
          {mission.civilization_id === 'egypt' && <EgyptExplorationScene onTapObject={handleTapObject} />}
          {mission.civilization_id === 'rome' && <RomeExplorationScene onTapObject={handleTapObject} />}
          {mission.civilization_id === 'maya' && <MayaExplorationScene onTapObject={handleTapObject} />}
        </div>

        <div className="exploration-hint">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Tap on objects to learn fun facts!</span>
        </div>
      </main>

      <footer className="exploration-footer">
        <button className="btn-continue" onClick={handleContinue}>
          Continue to Challenge
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </footer>

      {/* Fact Modal */}
      {showFactModal && currentFact && (
        <div className="fact-modal-overlay" onClick={() => setShowFactModal(false)}>
          <div className="fact-modal" onClick={e => e.stopPropagation()}>
            <button className="btn-close-modal" onClick={() => setShowFactModal(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3>{currentFact.name}</h3>
            <p>{currentFact.fact}</p>
            <div className="fact-collected">
              <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Fact Collected!</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Learning Objects Data
function getLearningObjects(civId: string) {
  const objects: Record<string, Array<{ id: string; name: string; fact: string }>> = {
    egypt: [
      { id: 'pyramid', name: 'Great Pyramid', fact: 'The Great Pyramid of Giza was built over 4,500 years ago! It took about 20 years to build and was the tallest building in the world for almost 4,000 years!' },
      { id: 'nile', name: 'Nile River', fact: 'The Nile River is one of the longest rivers in the world. It floods every year and leaves behind rich soil perfect for farming!' },
      { id: 'hieroglyph', name: 'Hieroglyphics', fact: 'Hieroglyphics were picture symbols that Egyptians used to write. Learning to read and write them took many years of practice!' }
    ],
    rome: [
      { id: 'colosseum', name: 'Colosseum', fact: 'The Colosseum could hold 50,000 people! It was used for games, shows, and fights, but everything was kept safe and kid-friendly.' },
      { id: 'road', name: 'Roman Road', fact: 'Roman roads were built so well that some are still used today, over 2,000 years later! They helped people travel across the empire.' },
      { id: 'aqueduct', name: 'Aqueduct', fact: 'Roman aqueducts carried water from mountains to cities. Some were over 100 miles long and used gravity to move the water!' }
    ],
    maya: [
      { id: 'temple', name: 'Pyramid Temple', fact: 'Mayan temples were built for important ceremonies and to watch the stars. The top of the temple was a special place for astronomers.' },
      { id: 'calendar', name: 'Calendar Stone', fact: 'The Maya had one of the most accurate calendars in the ancient world. They could even predict when eclipses would happen!' },
      { id: 'glyph', name: 'Mayan Glyphs', fact: 'Mayan glyphs were complex picture symbols. Some meant sounds, others meant whole ideas! It took 10-15 years to become a master scribe.' }
    ]
  };
  return objects[civId] || objects.egypt;
}

// Scene Components
function EgyptExplorationScene({ onTapObject }: { onTapObject: (obj: any) => void }) {
  const objects = getLearningObjects('egypt');
  return (
    <svg viewBox="0 0 400 300" className="exploration-scene">
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />
      <circle cx="350" cy="40" r="30" fill="#FFD700" opacity="0.8" />
      <path d="M0 180 Q100 170 200 180 Q300 190 400 180 L400 300 L0 300 Z" fill="#D4A574" />
      <path d="M0 220 Q100 215 200 225 Q300 235 400 220 L400 300 L0 300 Z" fill="#C4956A" />
      <polygon points="200 60 100 180 300 180" fill="#DEB887" />
      <polygon points="200 60 300 180 300 190 200 70 100 190 100 180" fill="#C9A86C" />
      <path d="M0 250 Q50 240 100 250 Q150 260 200 250 Q250 240 300 250 Q350 260 400 250" fill="none" stroke="#4A90D9" strokeWidth="15" />
      <g onClick={() => onTapObject(objects[0])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="200" cy="100" r="25" fill="transparent" />
        <text x="200" y="105" textAnchor="middle" fontSize="20">🏛️</text>
      </g>
      <g onClick={() => onTapObject(objects[1])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="100" cy="260" r="25" fill="transparent" />
        <text x="100" y="265" textAnchor="middle" fontSize="20">🌊</text>
      </g>
      <g onClick={() => onTapObject(objects[2])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="320" cy="180" r="25" fill="transparent" />
        <text x="320" y="185" textAnchor="middle" fontSize="20">📜</text>
      </g>
    </svg>
  );
}

function RomeExplorationScene({ onTapObject }: { onTapObject: (obj: any) => void }) {
  const objects = getLearningObjects('rome');
  return (
    <svg viewBox="0 0 400 300" className="exploration-scene">
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />
      <circle cx="50" cy="40" r="25" fill="#FFD700" opacity="0.8" />
      <rect x="0" y="200" width="400" height="100" fill="#8B7355" />
      <rect x="0" y="180" width="400" height="25" fill="#696969" />
      <ellipse cx="200" cy="160" rx="80" ry="40" fill="#D2B48C" />
      <ellipse cx="200" cy="160" rx="65" ry="30" fill="#2d2d44" />
      <rect x="130" y="110" width="140" height="60" fill="#D2B48C" />
      <ellipse cx="200" cy="110" rx="70" ry="22" fill="#C9A86C" />
      <g onClick={() => onTapObject(objects[0])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="200" cy="130" r="30" fill="transparent" />
        <text x="200" y="135" textAnchor="middle" fontSize="24">🏟️</text>
      </g>
      <g onClick={() => onTapObject(objects[1])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="200" cy="195" r="25" fill="transparent" />
        <text x="200" y="200" textAnchor="middle" fontSize="20">🛤️</text>
      </g>
      <g onClick={() => onTapObject(objects[2])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="320" cy="100" r="25" fill="transparent" />
        <text x="320" y="105" textAnchor="middle" fontSize="20">💧</text>
      </g>
    </svg>
  );
}

function MayaExplorationScene({ onTapObject }: { onTapObject: (obj: any) => void }) {
  const objects = getLearningObjects('maya');
  return (
    <svg viewBox="0 0 400 300" className="exploration-scene">
      <rect x="0" y="0" width="400" height="300" fill="#87CEEB" />
      <circle cx="200" cy="35" r="25" fill="#FFD700" opacity="0.9" />
      <ellipse cx="0" cy="80" rx="80" ry="100" fill="#228B22" opacity="0.5" />
      <ellipse cx="400" cy="80" rx="80" ry="100" fill="#228B22" opacity="0.5" />
      <rect x="0" y="200" width="400" height="100" fill="#228B22" />
      <polygon points="200 80 120 200 280 200" fill="#8B7355" />
      <polygon points="200 80 280 200 280 210 200 90 120 210 120 200" fill="#6B4423" />
      <rect x="185" y="150" width="30" height="50" fill="#5a3928" />
      <g onClick={() => onTapObject(objects[0])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="200" cy="120" r="30" fill="transparent" />
        <text x="200" y="125" textAnchor="middle" fontSize="24">🗿</text>
      </g>
      <g onClick={() => onTapObject(objects[1])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="200" cy="210" r="25" fill="transparent" />
        <text x="200" y="215" textAnchor="middle" fontSize="20">📅</text>
      </g>
      <g onClick={() => onTapObject(objects[2])} className="tap-object" style={{ cursor: 'pointer' }}>
        <circle cx="320" cy="170" r="25" fill="transparent" />
        <text x="320" y="175" textAnchor="middle" fontSize="20">📝</text>
      </g>
    </svg>
  );
}

export default { MissionBriefing, ExplorationScene };