import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { civilizations, badges, courierRanks } from '../data/seedData';
import './ParentDashboard.css';

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { state, getCivilizationProgress } = useGame();
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'settings'>('overview');

  const profile = state.currentProfile;

  // Calculate stats
  const totalMissions = 9;
  const completedMissions = state.timelineCards.length;
  const completionRate = Math.round((completedMissions / totalMissions) * 100);

  const totalBadges = badges.length;
  const earnedBadges = state.earnedBadges.length;

  return (
    <div className="parent-dashboard">
      <header className="dashboard-header">
        <button className="btn-back" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1>Parent / Teacher Dashboard</h1>
        <button className="btn-exit" onClick={() => navigate('/time-hub')}>
          Exit Dashboard
        </button>
      </header>

      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          Progress
        </button>
        <button
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <main className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="profile-card">
              <div className="profile-avatar" style={{ backgroundColor: '#FF6B6B' }}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2" />
                </svg>
              </div>
              <div className="profile-info">
                <h2>{profile?.nickname || 'Time Traveler'}</h2>
                <p>Grade: {profile?.grade_level || 3}</p>
                <p>Rank: {profile?.courier_rank || 'New Courier'}</p>
              </div>
            </div>

            <div className="overview-stats">
              <div className="stat-card">
                <div className="stat-icon stars">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="stat-details">
                  <span className="stat-value">{state.totalStars}</span>
                  <span className="stat-label">Total Stars</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon missions">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div className="stat-details">
                  <span className="stat-value">{completedMissions}/{totalMissions}</span>
                  <span className="stat-label">Missions</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon badges">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <div className="stat-details">
                  <span className="stat-value">{earnedBadges}/{totalBadges}</span>
                  <span className="stat-label">Badges</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon artifacts">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </div>
                <div className="stat-details">
                  <span className="stat-value">{state.earnedArtifacts.length}</span>
                  <span className="stat-label">Artifacts</span>
                </div>
              </div>
            </div>

            <div className="completion-card">
              <h3>Overall Progress</h3>
              <div className="completion-bar">
                <div className="completion-fill" style={{ width: `${completionRate}%` }} />
              </div>
              <span>{completionRate}% Complete</span>
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="tab-content">
            <h2>Civilization Progress</h2>

            {civilizations.map(civ => {
              const progress = getCivilizationProgress(civ.id);

              return (
                <div key={civ.id} className="progress-card">
                  <div className="progress-header">
                    <h3 style={{ color: civ.color }}>{civ.name}</h3>
                    <span>{progress.completed}/{progress.total} Missions</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${(progress.completed / progress.total) * 100}%`, backgroundColor: civ.color }}
                    />
                  </div>
                </div>
              );
            })}

            <h2>Earned Badges</h2>
            <div className="badges-grid">
              {badges.map(badge => {
                const isEarned = state.earnedBadges.includes(badge.id);

                return (
                  <div key={badge.id} className={`badge-item ${isEarned ? 'earned' : 'locked'}`}>
                    <div className="badge-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="8" r="7" />
                      </svg>
                    </div>
                    <span className="badge-name">{badge.name}</span>
                    {badge.civilization_id && (
                      <span className="badge-civ">{badge.civilization_id}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="tab-content">
            <h2>Learning Settings</h2>

            <div className="settings-group">
              <label className="setting-item">
                <span>Reading Level</span>
                <select defaultValue="medium">
                  <option value="simple">Simple</option>
                  <option value="medium">Medium</option>
                  <option value="advanced">Advanced</option>
                </select>
              </label>

              <label className="setting-item">
                <span>Read-Aloud Narration</span>
                <input type="checkbox" defaultChecked />
              </label>

              <label className="setting-item">
                <span>Daily Time Limit (minutes)</span>
                <input type="number" defaultValue={30} min={10} max={120} />
              </label>
            </div>

            <h2>Accessibility</h2>

            <div className="settings-group">
              <label className="setting-item">
                <span>High Contrast Mode</span>
                <input type="checkbox" />
              </label>

              <label className="setting-item">
                <span>Reduced Animations</span>
                <input type="checkbox" />
              </label>

              <label className="setting-item">
                <span>Dyslexia-Friendly Font</span>
                <input type="checkbox" />
              </label>

              <label className="setting-item">
                <span>No Timed Challenges</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>

            <div className="data-management">
              <h2>Data Management</h2>
              <button className="btn-secondary">Export Progress Report</button>
              <button className="btn-danger">Reset Progress</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}