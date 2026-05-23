import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { civilizations, artifacts } from '../data/seedData';
import './ArtifactMuseum.css';

export default function ArtifactMuseum() {
  const navigate = useNavigate();
  const { state, getArtifactsByCivilization } = useGame();
  const [selectedCiv, setSelectedCiv] = useState<string | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<any | null>(null);

  const handleArtifactClick = (artifact: any) => {
    setSelectedArtifact(artifact);
  };

  return (
    <div className="artifact-museum">
      <header className="museum-header">
        <button className="btn-back" onClick={() => navigate('/time-hub')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1>Artifact Museum</h1>
        <div className="header-spacer" />
      </header>

      <main className="museum-content">
        <p className="museum-intro">
          Welcome to your artifact collection! Each artifact tells a story from ancient history.
        </p>

        {/* Civilization Filter */}
        <div className="civ-filters">
          <button
            className={`filter-btn ${selectedCiv === null ? 'active' : ''}`}
            onClick={() => setSelectedCiv(null)}
          >
            All
          </button>
          {civilizations.map(civ => (
            <button
              key={civ.id}
              className={`filter-btn ${selectedCiv === civ.id ? 'active' : ''}`}
              onClick={() => setSelectedCiv(civ.id)}
              style={{ '--civ-color': civ.color } as React.CSSProperties}
            >
              {civ.name.split(' ')[1] || civ.name}
            </button>
          ))}
        </div>

        {/* Artifacts Grid */}
        <div className="artifacts-grid">
          {civilizations.map(civ => {
            const civArtifacts = getArtifactsByCivilization(civ.id);
            const isShowing = selectedCiv === null || selectedCiv === civ.id;

            if (!isShowing) return null;

            return (
              <div key={civ.id} className="civ-section">
                <h2 className="civ-title" style={{ color: civ.color }}>
                  {civ.name}
                </h2>
                <div className="artifacts-row">
                  {civArtifacts.map(artifact => {
                    const isUnlocked = state.earnedArtifacts.includes(artifact.id);

                    return (
                      <button
                        key={artifact.id}
                        className={`artifact-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                        onClick={() => isUnlocked && handleArtifactClick(artifact)}
                        disabled={!isUnlocked}
                      >
                        <div className="artifact-image">
                          {isUnlocked ? (
                            <svg viewBox="0 0 48 48" fill="currentColor">
                              <circle cx="24" cy="20" r="12" />
                              <path d="M16 36v-8a8 8 0 0 1 16 0v8" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <rect x="3" y="11" width="18" height="11" rx="2" />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                          )}
                        </div>
                        <span className="artifact-name">{artifact.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Collection Progress */}
        <div className="collection-progress">
          <h3>Collection Progress</h3>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(state.earnedArtifacts.length / artifacts.length) * 100}%` }}
            />
          </div>
          <span>{state.earnedArtifacts.length} of {artifacts.length} artifacts collected</span>
        </div>
      </main>

      {/* Artifact Detail Modal */}
      {selectedArtifact && (
        <div className="artifact-modal-overlay" onClick={() => setSelectedArtifact(null)}>
          <div className="artifact-modal" onClick={e => e.stopPropagation()}>
            <button className="btn-close" onClick={() => setSelectedArtifact(null)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="modal-artifact-image">
              <svg viewBox="0 0 48 48" fill="currentColor">
                <circle cx="24" cy="20" r="12" />
                <path d="M16 36v-8a8 8 0 0 1 16 0v8" />
              </svg>
            </div>

            <h2>{selectedArtifact.name}</h2>
            <p className="artifact-description">{selectedArtifact.description}</p>

            <div className="artifact-fact">
              <h4>Did You Know?</h4>
              <p>{selectedArtifact.fact_text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}