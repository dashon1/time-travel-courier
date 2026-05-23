import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { civilizations, knowledgeCards } from '../data/seedData';
import './Timeline.css';

export default function Timeline() {
  const navigate = useNavigate();
  const { state } = useGame();

  // Get timeline cards based on completed missions
  const completedCards = knowledgeCards.filter(card =>
    state.timelineCards.includes(`card-${card.id.replace('card-', '')}`)
  );

  // Sort by civilization
  const egyptCards = completedCards.filter(c => c.civilization === 'Ancient Egypt');
  const romeCards = completedCards.filter(c => c.civilization === 'Ancient Rome');
  const mayaCards = completedCards.filter(c => c.civilization === 'Mayan Civilization');

  const civColors: Record<string, string> = {
    'Ancient Egypt': '#D4A574',
    'Ancient Rome': '#8B4513',
    'Mayan Civilization': '#228B22'
  };

  return (
    <div className="timeline-screen">
      <header className="timeline-header">
        <button className="btn-back" onClick={() => navigate('/time-hub')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1>Timeline Builder</h1>
        <div className="header-spacer" />
      </header>

      <main className="timeline-content">
        <p className="timeline-intro">
          Watch history unfold as you complete missions! Each card represents a civilization you've explored.
        </p>

        {/* Timeline Visualization */}
        <div className="timeline-visual">
          <div className="timeline-line" />

          {['Ancient Egypt', 'Ancient Rome', 'Mayan Civilization'].map((civ, civIndex) => {
            const cards = civIndex === 0 ? egyptCards : civIndex === 1 ? romeCards : mayaCards;
            if (cards.length === 0) return null;

            return (
              <div key={civ} className="timeline-section">
                <div
                  className="timeline-marker"
                  style={{ backgroundColor: civColors[civ] }}
                >
                  <span>{civIndex + 1}</span>
                </div>
                <h2 className="timeline-civ-title" style={{ color: civColors[civ] }}>
                  {civ}
                </h2>

                <div className="timeline-cards">
                  {cards.map((card, index) => (
                    <div
                      key={card.id}
                      className="timeline-card"
                      style={{
                        borderColor: civColors[civ],
                        animationDelay: `${index * 0.2}s`
                      }}
                    >
                      <div className="card-header">
                        <span className="card-period">{card.timeline_period}</span>
                      </div>
                      <h3>{card.item}</h3>
                      <p className="card-person">{card.person}</p>
                      <div className="card-contribution">
                        <span className="contribution-label">Contribution:</span>
                        <span className="contribution-value">{card.contribution}</span>
                      </div>
                      <p className="card-fact">{card.fun_fact}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Summary */}
        <div className="timeline-summary">
          <h3>Your Journey Through Time</h3>
          <div className="summary-stats">
            <div className="stat-item">
              <span className="stat-value">{state.timelineCards.length}</span>
              <span className="stat-label">Missions Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">3</span>
              <span className="stat-label">Civilizations Explored</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{state.totalStars}</span>
              <span className="stat-label">Stars Earned</span>
            </div>
          </div>
        </div>

        {state.timelineCards.length === 0 && (
          <div className="empty-timeline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <h2>Your Timeline is Empty</h2>
            <p>Complete missions to add cards to your timeline!</p>
            <button onClick={() => navigate('/civilizations')}>
              Start Exploring
            </button>
          </div>
        )}
      </main>
    </div>
  );
}