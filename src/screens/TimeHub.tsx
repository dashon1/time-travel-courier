import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { civilizations, courierRanks } from '../data/seedData';
import './TimeHub.css';

// Time Machine Component
const TimeMachineVisual = () => {
  return (
    <div className="time-machine-visual">
      <svg viewBox="0 0 300 350" className="hub-time-machine">
        {/* Machine base */}
        <ellipse cx="150" cy="320" rx="100" ry="25" fill="#4a4a4a" />
        <rect x="50" y="270" width="200" height="50" rx="15" fill="#5c5c5c" />
        <rect x="35" y="240" width="230" height="40" rx="8" fill="#6b6b6b" />

        {/* Main cylinder */}
        <ellipse cx="150" cy="150" rx="90" ry="100" fill="#7c3aed" />
        <ellipse cx="150" cy="150" rx="70" ry="80" fill="#8b5cf6" />

        {/* Portal window */}
        <ellipse cx="150" cy="150" rx="50" ry="60" fill="#1e1e2e" />
        <ellipse cx="150" cy="150" rx="45" ry="55" fill="#2d2d44" />

        {/* Portal swirl effect */}
        <g className="portal-swirl">
          <ellipse cx="150" cy="150" rx="35" ry="45" fill="none" stroke="#c084fc" strokeWidth="2" opacity="0.5" />
          <ellipse cx="150" cy="150" rx="25" ry="35" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.7" />
          <ellipse cx="150" cy="150" rx="15" ry="20" fill="none" stroke="#c084fc" strokeWidth="2" opacity="0.9" />
        </g>

        {/* Steam pipes */}
        <rect x="40" y="190" width="20" height="60" rx="8" fill="#4a4a4a" />
        <rect x="240" y="190" width="20" height="60" rx="8" fill="#4a4a4a" />

        {/* Steam */}
        <g className="steam">
          <circle cx="50" cy="180" r="10" fill="white" opacity="0.5" />
          <circle cx="60" cy="165" r="8" fill="white" opacity="0.3" />
          <circle cx="250" cy="180" r="10" fill="white" opacity="0.5" />
          <circle cx="240" cy="165" r="8" fill="white" opacity="0.3" />
        </g>

        {/* Clock */}
        <circle cx="150" cy="80" r="30" fill="#f8fafc" />
        <circle cx="150" cy="80" r="26" fill="#1e1e2e" />
        {[...Array(12)].map((_, i) => (
          <line
            key={i}
            x1="150"
            y1="80"
            x2="150"
            y2={i % 3 === 0 ? 60 : 67}
            stroke="#f8fafc"
            strokeWidth={i % 3 === 0 ? 3 : 2}
            transform={`rotate(${i * 30} 150 80)`}
          />
        ))}
        <line x1="150" y1="80" x2="150" y2="62" stroke="#f8fafc" strokeWidth="3" />
        <line x1="150" y1="80" x2="163" y2="80" stroke="#f8fafc" strokeWidth="2" />
        <circle cx="150" cy="80" r="4" fill="#c084fc" />

        {/* Control panel */}
        <rect x="80" y="290" width="40" height="20" rx="5" fill="#22c55e" />
        <rect x="130" y="290" width="40" height="20" rx="5" fill="#3b82f6" />
        <rect x="180" y="290" width="40" height="20" rx="5" fill="#ef4444" />
      </svg>
    </div>
  );
};

// Civilization Portal Component
const CivilizationPortal = ({ civ, progress, onClick }: { civ: any, progress: any, onClick: () => void }) => {
  return (
    <button className="portal-card" onClick={onClick} style={{ '--portal-color': civ.color } as React.CSSProperties}>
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
      <div className="portal-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(progress.completed / progress.total) * 100}%` }}
          />
        </div>
        <span>{progress.completed}/{progress.total} Missions</span>
      </div>
    </button>
  );
};

// Badge Preview Component
const BadgePreview = ({ badges, earned }: { badges: any[], earned: string[] }) => {
  const displayBadges = badges.slice(0, 4);

  return (
    <div className="badge-preview">
      <h3>Recent Badges</h3>
      <div className="badges-grid">
        {displayBadges.map(badge => (
          <div
            key={badge.id}
            className={`badge-item ${earned.includes(badge.id) ? 'earned' : 'locked'}`}
          >
            <div className="badge-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="6" />
                <path d="M22 12c0 5.5-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2c1.5 0 2.9.4 4.2 1l1.4-1.4C15.5 1.1 13.8.5 12 .5 6.1.5 1.5 5.1 1.5 11s4.6 10.5 10.5 10.5c1.8 0 3.5-.5 5-1.5l1.4 1.4c-1.3 1-2.8 1.6-4.4 1.6-5.5 0-10-4.5-10-10s4.5-10 10-10" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Daily Mission Component
const DailyMission = ({ mission, onClick }: { mission: any, onClick: () => void }) => {
  if (!mission) return null;

  const civ = civilizations.find(c => c.id === mission.civilization_id);

  return (
    <button className="daily-mission-card" onClick={onClick}>
      <div className="daily-badge">Daily Mission</div>
      <h4>{mission.title}</h4>
      <p>{civ?.name}</p>
      <div className="daily-reward">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        <span>+5 Stars</span>
      </div>
    </button>
  );
};

export default function TimeHub() {
  const navigate = useNavigate();
  const { state, getCivilizationProgress, getBadgesByCivilization } = useGame();

  const profile = state.currentProfile;
  const rank = courierRanks.find(r => r.rank === profile?.courier_rank) || courierRanks[0];

  // Get current rank info
  const currentRankIndex = courierRanks.findIndex(r => r.rank === profile?.courier_rank);
  const nextRank = courierRanks[currentRankIndex + 1];
  const starsToNextRank = nextRank ? nextRank.stars - (profile?.total_stars || 0) : 0;

  // Find daily mission (first incomplete mission)
  const getDailyMission = () => {
    const egyptMissions = ['egypt-1', 'egypt-2', 'egypt-3'];
    const incomplete = egyptMissions.find(id => !state.timelineCards.includes(`card-${id}`));
    if (incomplete) {
      const missions = require('../../data/seedData').missions;
      return missions.find((m: any) => m.id === incomplete);
    }
    return null;
  };

  const dailyMission = getDailyMission();

  return (
    <div className="time-hub">
      {/* Header */}
      <header className="hub-header">
        <button className="btn-back" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="hub-user-info">
          <div className="user-avatar" style={{ backgroundColor: '#FF6B6B' }}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2" />
            </svg>
          </div>
          <div className="user-details">
            <h2>{profile?.nickname || 'Time Traveler'}</h2>
            <span className="user-rank">{profile?.courier_rank || 'New Courier'}</span>
          </div>
        </div>

        <button className="btn-settings" onClick={() => navigate('/settings')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <main className="hub-content">
        {/* Time Machine Visual */}
        <TimeMachineVisual />

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item stars">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>{profile?.total_stars || 0} Stars</span>
          </div>

          <div className="stat-item rank">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>Rank {currentRankIndex + 1}</span>
          </div>

          <div className="stat-item missions">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>{state.timelineCards.length} Completed</span>
          </div>
        </div>

        {/* Progress to Next Rank */}
        {nextRank && (
          <div className="rank-progress">
            <div className="rank-progress-label">
              <span>Next: {nextRank.rank}</span>
              <span>{starsToNextRank} stars to go</span>
            </div>
            <div className="rank-progress-bar">
              <div
                className="rank-progress-fill"
                style={{
                  width: `${((profile?.total_stars || 0) - rank.stars) / (nextRank.stars - rank.stars) * 100}%`
                }}
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="hub-nav-grid">
          <button className="nav-btn primary" onClick={() => navigate('/civilizations')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            <span>Start Mission</span>
          </button>

          <button className="nav-btn" onClick={() => navigate('/civilizations')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>Civilizations</span>
          </button>

          <button className="nav-btn" onClick={() => navigate('/artifact-museum')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span>Artifact Museum</span>
          </button>

          <button className="nav-btn" onClick={() => navigate('/timeline')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
            <span>Timeline</span>
          </button>

          <button className="nav-btn" onClick={() => navigate('/my-badges')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
            <span>My Badges</span>
          </button>

          <button className="nav-btn" onClick={() => navigate('/settings')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <span>Settings</span>
          </button>
        </div>

        {/* Daily Mission */}
        {dailyMission && (
          <DailyMission
            mission={dailyMission}
            onClick={() => navigate(`/mission/${dailyMission.id}`)}
          />
        )}
      </main>
    </div>
  );
}