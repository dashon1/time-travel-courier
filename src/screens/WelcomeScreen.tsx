import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './WelcomeScreen.css';

// Animated stars for background
const Stars = () => {
  return (
    <div className="stars-container">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

// Animated time machine
const TimeMachine = () => {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 1000);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`time-machine-container ${pulse ? 'pulse' : ''}`}>
      <svg viewBox="0 0 200 250" className="time-machine-svg">
        {/* Machine base */}
        <ellipse cx="100" cy="220" rx="80" ry="20" fill="#4a4a4a" />
        <rect x="30" y="180" width="140" height="40" rx="10" fill="#5c5c5c" />
        <rect x="20" y="160" width="160" height="30" rx="5" fill="#6b6b6b" />

        {/* Main cylinder */}
        <ellipse cx="100" cy="100" rx="70" ry="80" fill="#7c3aed" />
        <ellipse cx="100" cy="100" rx="55" ry="65" fill="#8b5cf6" />

        {/* Door */}
        <ellipse cx="100" cy="100" rx="40" ry="50" fill="#1e1e2e" />
        <ellipse cx="100" cy="100" rx="35" ry="45" fill="#2d2d44" />

        {/* Glowing ring */}
        <ellipse cx="100" cy="100" rx="60" ry="70" fill="none" stroke="#c084fc" strokeWidth="4" opacity="0.5" />

        {/* Steam pipes */}
        <rect x="25" y="130" width="15" height="50" rx="5" fill="#4a4a4a" />
        <rect x="160" y="130" width="15" height="50" rx="5" fill="#4a4a4a" />

        {/* Steam effect */}
        <g className="steam">
          <circle cx="32" cy="120" r="8" fill="white" opacity="0.6" />
          <circle cx="40" cy="110" r="6" fill="white" opacity="0.4" />
          <circle cx="168" cy="120" r="8" fill="white" opacity="0.6" />
          <circle cx="160" cy="110" r="6" fill="white" opacity="0.4" />
        </g>

        {/* Clock face */}
        <circle cx="100" cy="60" r="20" fill="#f8fafc" />
        <circle cx="100" cy="60" r="17" fill="#1e1e2e" />
        {[...Array(12)].map((_, i) => (
          <line
            key={i}
            x1="100"
            y1="60"
            x2="100"
            y2={i % 3 === 0 ? 47 : 52}
            stroke="#f8fafc"
            strokeWidth={i % 3 === 0 ? 2 : 1}
            transform={`rotate(${i * 30} 100 60)`}
          />
        ))}
        <line x1="100" y1="60" x2="100" y2="48" stroke="#f8fafc" strokeWidth="2" />
        <line x1="100" y1="60" x2="108" y2="60" stroke="#f8fafc" strokeWidth="1.5" />
        <circle cx="100" cy="60" r="3" fill="#c084fc" />

        {/* Antenna */}
        <line x1="100" y1="40" x2="100" y2="15" stroke="#5c5c5c" strokeWidth="3" />
        <circle cx="100" cy="12" r="5" fill="#ef4444" />
        <circle cx="100" cy="12" r="3" fill="#fca5a5" className="blink" />
      </svg>
    </div>
  );
};

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useGame();
  const [showProfiles, setShowProfiles] = useState(false);
  const [showParents, setShowParents] = useState(false);

  const handleStartAdventure = () => {
    if (state.currentProfile) {
      navigate('/time-hub');
    } else {
      setShowProfiles(true);
    }
  };

  const handleGuestMode = () => {
    const guestProfile = {
      id: 'guest',
      user_id: 'guest',
      nickname: 'Time Traveler',
      grade_level: 3,
      reading_level: 'medium' as const,
      avatar_id: 'avatar-1',
      total_stars: 0,
      courier_rank: 'New Courier',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    dispatch({ type: 'SET_PROFILE', payload: guestProfile });
    navigate('/time-hub');
  };

  const handleProfileSelect = (profile: any) => {
    dispatch({ type: 'SET_PROFILE', payload: profile });
    navigate('/time-hub');
  };

  return (
    <div className="welcome-screen">
      <Stars />

      <div className="welcome-content">
        <div className="logo-container">
          <h1 className="app-title">
            <span className="title-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </span>
            Time-Travel Courier
          </h1>
          <p className="app-tagline">Where History Becomes an Adventure!</p>
        </div>

        <TimeMachine />

        <div className="welcome-buttons">
          <button
            className="btn-primary btn-start"
            onClick={handleStartAdventure}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Start Adventure!
          </button>

          <button
            className="btn-secondary"
            onClick={() => setShowProfiles(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Choose Profile
          </button>

          <button
            className="btn-secondary"
            onClick={handleGuestMode}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            Play as Guest
          </button>

          <button
            className="btn-link"
            onClick={() => navigate('/parent-dashboard')}
          >
            Parent / Teacher Area
          </button>
        </div>

        <div className="features-preview">
          <div className="feature-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Explore Ancient Worlds</span>
          </div>
          <div className="feature-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
            <span>Complete Missions</span>
          </div>
          <div className="feature-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
            <span>Earn Badges</span>
          </div>
        </div>
      </div>

      {/* Profile Selection Modal */}
      {showProfiles && (
        <div className="modal-overlay" onClick={() => setShowProfiles(false)}>
          <div className="modal-content profile-modal" onClick={e => e.stopPropagation()}>
            <h2>Choose Your Profile</h2>
            <p className="modal-subtitle">Who's going on this adventure?</p>

            <div className="profiles-list">
              {/* Sample saved profiles */}
              <button className="profile-card" onClick={() => handleProfileSelect({
                id: 'profile-1',
                user_id: 'user-1',
                nickname: 'Alex',
                grade_level: 3,
                reading_level: 'medium',
                avatar_id: 'avatar-1',
                total_stars: 25,
                courier_rank: 'Artifact Runner',
                created_at: '2024-01-01',
                updated_at: '2024-01-15'
              })}>
                <div className="profile-avatar" style={{ backgroundColor: '#FF6B6B' }}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2" />
                  </svg>
                </div>
                <div className="profile-info">
                  <h3>Alex</h3>
                  <p>Artifact Runner</p>
                  <div className="profile-stars">25 stars</div>
                </div>
              </button>

              <button className="profile-card" onClick={() => handleProfileSelect({
                id: 'profile-2',
                user_id: 'user-1',
                nickname: 'Maya',
                grade_level: 4,
                reading_level: 'advanced',
                avatar_id: 'avatar-2',
                total_stars: 50,
                courier_rank: 'History Explorer',
                created_at: '2024-01-01',
                updated_at: '2024-01-15'
              })}>
                <div className="profile-avatar" style={{ backgroundColor: '#4ECDC4' }}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2" />
                  </svg>
                </div>
                <div className="profile-info">
                  <h3>Maya</h3>
                  <p>History Explorer</p>
                  <div className="profile-stars">50 stars</div>
                </div>
              </button>

              <button className="profile-card add-profile" onClick={() => navigate('/avatar-selection')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Add New Profile</span>
              </button>
            </div>

            <button className="btn-close" onClick={() => setShowProfiles(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}