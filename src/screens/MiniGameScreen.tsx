import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import './MiniGameScreen.css';

// Symbol Match Game Component
function SymbolMatchGame({ missionId, onComplete }: { missionId: string, onComplete: (success: boolean) => void }) {
  const [symbols] = useState([
    { symbol: '𓂀', meaning: 'Eye', correct: 'Eye of Horus' },
    { symbol: '𓋹', meaning: 'Life', correct: 'Ankh - Symbol of Life' },
    { symbol: '𓇋', meaning: 'Reed', correct: 'Reed Plant' },
    { symbol: '𓎛', meaning: 'Sun', correct: 'Sun Disk' }
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const current = symbols[currentIndex];
  const options = ['Eye of Horus', 'Ankh - Symbol of Life', 'Reed Plant', 'Sun Disk'].sort(() => Math.random() - 0.5);

  const handleSelect = (option: string) => {
    if (showResult) return;
    setSelected(option);
    setShowResult(true);

    const isCorrect = option === current.correct;
    if (isCorrect) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentIndex < symbols.length - 1) {
        setCurrentIndex(i => i + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        onComplete(score + (isCorrect ? 1 : 0) >= 3);
      }
    }, 1500);
  };

  return (
    <div className="mini-game symbol-match">
      <div className="game-header">
        <h2>Symbol Match</h2>
        <div className="game-progress">
          <span>{currentIndex + 1}/{symbols.length}</span>
        </div>
      </div>

      <div className="symbol-display">
        <div className="symbol">{current.symbol}</div>
        <p>What does this symbol mean?</p>
      </div>

      <div className="options-grid">
        {options.map((option, i) => (
          <button
            key={i}
            className={`option-btn ${selected === option ? 'selected' : ''} ${
              showResult ? (option === current.correct ? 'correct' : (option === selected ? 'incorrect' : '')) : ''
            }`}
            onClick={() => handleSelect(option)}
            disabled={showResult}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="score-display">
        <span>Score: {score}/{symbols.length}</span>
      </div>
    </div>
  );
}

// Build Path Game Component
function BuildPathGame({ missionId, onComplete }: { missionId: string, onComplete: (success: boolean) => void }) {
  const grid = [
    ['start', '', '', '', ''],
    ['', '', '', '', ''],
    ['', '', '', '', 'end']
  ];
  const pathCells = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]];
  const [placed, setPlaced] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState<number[][]>([]);
  const [stepCount, setStepCount] = useState(0);

  const handleCellClick = (row: number, col: number) => {
    if (placed.includes(`${row}-${col}`)) return;
    if (stepCount >= 5) return;

    const newPlaced = [...placed, `${row}-${col}`];
    setPlaced(newPlaced);
    setStepCount(s => s + 1);

    const newPath = [...currentPath, [row, col]];
    setCurrentPath(newPath);

    // Check if reached end
    if (row === 2 && col === 4) {
      onComplete(true);
    }
  };

  const handleReset = () => {
    setPlaced([]);
    setCurrentPath([]);
    setStepCount(0);
  };

  return (
    <div className="mini-game build-path">
      <div className="game-header">
        <h2>Build the Path</h2>
        <button className="btn-reset" onClick={handleReset}>Reset</button>
      </div>

      <p className="game-instructions">Build a path from the start to the end!</p>

      <div className="path-grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="path-row">
            {row.map((cell, colIndex) => {
              const isStart = rowIndex === 0 && colIndex === 0;
              const isEnd = rowIndex === 2 && colIndex === 4;
              const isPlaced = placed.includes(`${rowIndex}-${colIndex}`);
              const isInPath = currentPath.some(p => p[0] === rowIndex && p[1] === colIndex);

              return (
                <button
                  key={colIndex}
                  className={`path-cell ${isStart ? 'start' : ''} ${isEnd ? 'end' : ''} ${isPlaced ? 'placed' : ''} ${isInPath ? 'in-path' : ''}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                  disabled={isStart || isEnd || stepCount >= 5}
                >
                  {isStart && <span>START</span>}
                  {isEnd && <span>END</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="path-steps">
        <span>Steps placed: {stepCount}/5</span>
      </div>
    </div>
  );
}

// Artifact Sort Game Component
function ArtifactSortGame({ missionId, onComplete }: { missionId: string, onComplete: (success: boolean) => void }) {
  const items = [
    { name: 'Papyrus Scroll', civ: 'egypt' },
    { name: 'Roman Coin', civ: 'rome' },
    { name: 'Calendar Tablet', civ: 'maya' },
    { name: 'Measuring Rope', civ: 'egypt' },
    { name: 'Aqueduct Stone', civ: 'rome' },
    { name: 'Maize Basket', civ: 'maya' }
  ];

  const [shuffledItems] = useState(() => [...items].sort(() => Math.random() - 0.5));
  const [sorted, setSorted] = useState<Record<string, string[]>>({ egypt: [], rome: [], maya: [] });
  const [currentItem, setCurrentItem] = useState(0);
  const [score, setScore] = useState(0);

  const current = shuffledItems[currentItem];

  const handleSort = (civ: string) => {
    const isCorrect = civ === current.civ;
    if (isCorrect) setScore(s => s + 1);

    setSorted(prev => ({
      ...prev,
      [civ]: [...prev[civ], current.name]
    }));

    if (currentItem < shuffledItems.length - 1) {
      setCurrentItem(i => i + 1);
    } else {
      onComplete(score + (isCorrect ? 1 : 0) >= 4);
    }
  };

  return (
    <div className="mini-game artifact-sort">
      <div className="game-header">
        <h2>Artifact Sort</h2>
        <div className="game-progress">
          <span>{currentItem + 1}/{shuffledItems.length}</span>
        </div>
      </div>

      <p className="game-instructions">Sort the artifact to the correct civilization!</p>

      <div className="current-artifact">
        <div className="artifact-name">{current?.name}</div>
      </div>

      <div className="sort-baskets">
        <button className="basket egypt" onClick={() => handleSort('egypt')}>
          <span>🇪🇬 Egypt</span>
        </button>
        <button className="basket rome" onClick={() => handleSort('rome')}>
          <span>🇮🇹 Rome</span>
        </button>
        <button className="basket maya" onClick={() => handleSort('maya')}>
          <span>🌎 Maya</span>
        </button>
      </div>

      <div className="score-display">
        <span>Score: {score}/{shuffledItems.length}</span>
      </div>
    </div>
  );
}

// Mini-Game Screen
export default function MiniGameScreen() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const { getMissionById } = useGame();
  const [gameType, setGameType] = useState<'symbol' | 'path' | 'sort'>('sort');
  const [gameComplete, setGameComplete] = useState(false);
  const [success, setSuccess] = useState(false);

  const mission = getMissionById(missionId || '');

  useEffect(() => {
    // Assign game based on mission
    if (missionId) {
      const hash = missionId.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
      const types: ('symbol' | 'path' | 'sort')[] = ['symbol', 'path', 'sort'];
      setGameType(types[hash % 3]);
    }
  }, [missionId]);

  if (!mission) {
    return (
      <div className="mini-game-screen">
        <div className="error-message">
          <h2>Game Not Found</h2>
          <button onClick={() => navigate('/civilizations')}>Return</button>
        </div>
      </div>
    );
  }

  const civColor = mission.civilization_id === 'egypt' ? '#D4A574' :
                  mission.civilization_id === 'rome' ? '#8B4513' : '#228B22';

  const handleGameComplete = (isSuccess: boolean) => {
    setGameComplete(true);
    setSuccess(isSuccess);
  };

  const handleContinue = () => {
    if (success) {
      navigate(`/mission/${missionId}/delivery`);
    } else {
      // Let them retry
      setGameComplete(false);
      setSuccess(false);
    }
  };

  return (
    <div className="mini-game-screen">
      <header className="game-header-bar" style={{ '--civ-color': civColor } as React.CSSProperties}>
        <button className="btn-back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h2>Challenge Time!</h2>
        <div className="header-spacer" />
      </header>

      <main className="game-content">
        {!gameComplete && gameType === 'symbol' && (
          <SymbolMatchGame missionId={missionId || ''} onComplete={handleGameComplete} />
        )}
        {!gameComplete && gameType === 'path' && (
          <BuildPathGame missionId={missionId || ''} onComplete={handleGameComplete} />
        )}
        {!gameComplete && gameType === 'sort' && (
          <ArtifactSortGame missionId={missionId || ''} onComplete={handleGameComplete} />
        )}

        {gameComplete && (
          <div className="game-result">
            <div className={`result-icon ${success ? 'success' : 'retry'}`}>
              {success ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              )}
            </div>
            <h2>{success ? 'Great Job!' : 'Try Again!'}</h2>
            <p>{success ? 'You solved the puzzle!' : 'You can try again!'}</p>
            <button className={`btn-result ${success ? 'success' : 'retry'}`} onClick={handleContinue}>
              {success ? 'Continue to Delivery' : 'Try Again'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}