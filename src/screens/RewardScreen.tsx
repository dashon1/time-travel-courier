import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './RewardScreen.css';

export default function RewardScreen() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const {
    getMissionById,
    getKnowledgeCardByMission,
    getArtifactsByCivilization,
    state,
    dispatch
  } = useGame();

  const mission = getMissionById(missionId || '');

  if (!mission) {
    return (
      <div className="reward-screen">
        <div className="error-message">
          <h2>Mission Not Found</h2>
          <button onClick={() => navigate('/time-hub')}>Return to Time Hub</button>
        </div>
      </div>
    );
  }

  const civColor = mission.civilization_id === 'egypt' ? '#D4A574' :
                  mission.civilization_id === 'rome' ? '#8B4513' : '#228B22';

  const knowledgeCard = getKnowledgeCardByMission(missionId || '');
  const artifacts = getArtifactsByCivilization(mission.civilization_id);
  const missionArtifact = artifacts.find(a => a.related_mission_id === missionId);

  const handleClaimRewards = () => {
    // Mark mission complete
    dispatch({ type: 'ADD_STARS', payload: 5 });
    if (missionArtifact) {
      dispatch({ type: 'UNLOCK_ARTIFACT', payload: missionArtifact.id });
    }
    if (missionId) {
      dispatch({ type: 'ADD_TIMELINE_CARD', payload: `card-${missionId}` });
    }
    dispatch({ type: 'UNLOCK_BADGE', payload: `${mission.civilization_id}-${mission.order_num}` });
    dispatch({ type: 'RESET_MISSION' });
  };

  return (
    <div className="reward-screen">
      <div className="rewards-container">
        {/* Confetti Animation */}
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#c084fc', '#fbbf24', '#22c55e', '#ef4444', '#3b82f6'][i % 5]
              }}
            />
          ))}
        </div>

        <div className="reward-header">
          <div className="success-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1>Mission Complete!</h1>
          <p className="mission-title">{mission.title}</p>
        </div>

        <div className="rewards-grid">
          {/* Stars Earned */}
          <div className="reward-card stars">
            <div className="reward-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div className="reward-info">
              <span className="reward-value">+5</span>
              <span className="reward-label">Stars Earned</span>
            </div>
          </div>

          {/* Badge Earned */}
          <div className="reward-card badge">
            <div className="reward-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="7" />
                <path d="M22 12c0 5.5-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2c1.5 0 2.9.4 4.2 1l1.4-1.4C15.5 1.1 13.8.5 12 .5 6.1.5 1.5 5.1 1.5 11s4.6 10.5 10.5 10.5c1.8 0 3.5-.5 5-1.5l1.4 1.4c-1.3 1-2.8 1.6-4.4 1.6-5.5 0-10-4.5-10-10s4.5-10 10-10" />
              </svg>
            </div>
            <div className="reward-info">
              <span className="reward-value">{mission.recipient_type} Helper</span>
              <span className="reward-label">Badge Earned!</span>
            </div>
          </div>

          {/* Artifact Unlocked */}
          {missionArtifact && (
            <div className="reward-card artifact">
              <div className="reward-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <div className="reward-info">
                <span className="reward-value">{missionArtifact.name}</span>
                <span className="reward-label">Artifact Unlocked!</span>
              </div>
            </div>
          )}
        </div>

        {/* Knowledge Card */}
        {knowledgeCard && (
          <div className="knowledge-card">
            <h3>Knowledge Card</h3>
            <div className="card-content">
              <div className="card-field">
                <span className="field-label">Civilization</span>
                <span className="field-value">{knowledgeCard.civilization}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Item</span>
                <span className="field-value">{knowledgeCard.item}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Person</span>
                <span className="field-value">{knowledgeCard.person}</span>
              </div>
              <div className="card-field highlight">
                <span className="field-label">Key Contribution</span>
                <span className="field-value">{knowledgeCard.contribution}</span>
              </div>
              <div className="card-field">
                <span className="field-label">Fun Fact</span>
                <span className="field-value">{knowledgeCard.fun_fact}</span>
              </div>
            </div>
          </div>
        )}

        <div className="action-buttons">
          <button className="btn-claim" onClick={handleClaimRewards}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Claim Rewards & Continue
          </button>
        </div>
      </div>
    </div>
  );
}