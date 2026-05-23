import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './SettingsScreen.css';

export default function SettingsScreen() {
  const navigate = useNavigate();
  const { accessibility, setAccessibility } = useGame();

  const handleToggle = (key: keyof typeof accessibility) => {
    setAccessibility({
      ...accessibility,
      [key]: !accessibility[key]
    });
  };

  return (
    <div className="settings-screen">
      <header className="settings-header">
        <button className="btn-back" onClick={() => navigate('/time-hub')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1>Settings</h1>
        <div className="header-spacer" />
      </header>

      <main className="settings-content">
        <section className="settings-section">
          <h2>Accessibility</h2>
          <p className="section-description">
            Customize the app to make learning easier and more comfortable for you.
          </p>

          <div className="settings-list">
            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">Read-Aloud Narration</span>
                <span className="setting-description">Have text read aloud to you</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.narration_enabled}
                onChange={() => handleToggle('narration_enabled')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">High Contrast Mode</span>
                <span className="setting-description">Make colors stronger and text clearer</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.high_contrast}
                onChange={() => handleToggle('high_contrast')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">Reduced Animations</span>
                <span className="setting-description">Use simpler animations</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.reduced_animation}
                onChange={() => handleToggle('reduced_animation')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">Dyslexia-Friendly Font</span>
                <span className="setting-description">Use a font that's easier to read</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.dyslexia_font}
                onChange={() => handleToggle('dyslexia_font')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">Simple Language Mode</span>
                <span className="setting-description">Use shorter words and sentences</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.simple_language}
                onChange={() => handleToggle('simple_language')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">No Timed Pressure</span>
                <span className="setting-description">Take as long as you need on challenges</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.no_timed_pressure}
                onChange={() => handleToggle('no_timed_pressure')}
              />
            </label>

            <label className="setting-row">
              <div className="setting-info">
                <span className="setting-name">Low Stimulation Mode</span>
                <span className="setting-description">Reduce sounds and visual effects</span>
              </div>
              <input
                type="checkbox"
                checked={accessibility.low_stimulation}
                onChange={() => handleToggle('low_stimulation')}
              />
            </label>
          </div>
        </section>

        <section className="settings-section">
          <h2>About Time-Travel Courier</h2>
          <div className="about-content">
            <p>
              Time-Travel Courier is an educational adventure game designed for elementary school children.
              Explore ancient civilizations, complete missions, and learn history through play!
            </p>
            <div className="version-info">
              <span>Version 1.0.0 (MVP)</span>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2>Privacy & Safety</h2>
          <div className="privacy-info">
            <div className="privacy-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <div>
                <h4>Child-Safe Design</h4>
                <p>No ads, no public chat, no unsafe links.</p>
              </div>
            </div>
            <div className="privacy-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <div>
                <h4>Privacy Protected</h4>
                <p>We collect only what's needed for learning.</p>
              </div>
            </div>
            <div className="privacy-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div>
                <h4>COPPA Compliant</h4>
                <p>Designed for children's privacy in the US.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}