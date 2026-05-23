import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  ChildProfile,
  GameState,
  Mission,
  Civilization,
  Artifact,
  Badge,
  Quiz,
  KnowledgeCard,
  AccessibilitySettings
} from '../types';
import {
  missions,
  civilizations,
  artifacts,
  badges,
  quizzes,
  knowledgeCards,
  courierRanks
} from '../data/seedData';

// Initial State
const initialState: GameState = {
  currentProfile: null,
  currentMission: null,
  currentStep: 0,
  collectedItems: [],
  earnedBadges: [],
  earnedArtifacts: [],
  timelineCards: [],
  totalStars: 0
};

// Accessibility Settings
const defaultAccessibility: AccessibilitySettings = {
  narration_enabled: true,
  high_contrast: false,
  reduced_animation: false,
  dyslexia_font: false,
  simple_language: false,
  no_timed_pressure: true,
  low_stimulation: false
};

// Action Types
type GameAction =
  | { type: 'SET_PROFILE'; payload: ChildProfile }
  | { type: 'SELECT_MISSION'; payload: Mission }
  | { type: 'COMPLETE_STEP' }
  | { type: 'COLLECT_ITEM'; payload: string }
  | { type: 'UNLOCK_BADGE'; payload: string }
  | { type: 'UNLOCK_ARTIFACT'; payload: string }
  | { type: 'ADD_TIMELINE_CARD'; payload: string }
  | { type: 'ADD_STARS'; payload: number }
  | { type: 'COMPLETE_MISSION'; payload: { score: number; stars: number } }
  | { type: 'RESET_MISSION' }
  | { type: 'LOGOUT' }
  | { type: 'LOAD_SAVED_STATE'; payload: GameState };

// Reducer
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, currentProfile: action.payload };

    case 'SELECT_MISSION':
      return {
        ...state,
        currentMission: action.payload,
        currentStep: 0,
        collectedItems: []
      };

    case 'COMPLETE_STEP':
      return { ...state, currentStep: state.currentStep + 1 };

    case 'COLLECT_ITEM':
      if (state.collectedItems.includes(action.payload)) {
        return state;
      }
      return { ...state, collectedItems: [...state.collectedItems, action.payload] };

    case 'UNLOCK_BADGE':
      if (state.earnedBadges.includes(action.payload)) {
        return state;
      }
      return { ...state, earnedBadges: [...state.earnedBadges, action.payload] };

    case 'UNLOCK_ARTIFACT':
      if (state.earnedArtifacts.includes(action.payload)) {
        return state;
      }
      return { ...state, earnedArtifacts: [...state.earnedArtifacts, action.payload] };

    case 'ADD_TIMELINE_CARD':
      if (state.timelineCards.includes(action.payload)) {
        return state;
      }
      return { ...state, timelineCards: [...state.timelineCards, action.payload] };

    case 'ADD_STARS':
      return {
        ...state,
        totalStars: state.totalStars + action.payload,
        currentProfile: state.currentProfile ? {
          ...state.currentProfile,
          total_stars: state.currentProfile.total_stars + action.payload
        } : null
      };

    case 'COMPLETE_MISSION': {
      const mission = state.currentMission;
      if (!mission) return state;

      return {
        ...state,
        currentProfile: state.currentProfile ? {
          ...state.currentProfile,
          total_stars: state.currentProfile.total_stars + action.payload.stars,
          courier_rank: getCourierRank(state.currentProfile.total_stars + action.payload.stars)
        } : null,
        totalStars: state.totalStars + action.payload.stars
      };
    }

    case 'RESET_MISSION':
      return {
        ...state,
        currentMission: null,
        currentStep: 0,
        collectedItems: []
      };

    case 'LOGOUT':
      return initialState;

    case 'LOAD_SAVED_STATE':
      return action.payload;

    default:
      return state;
  }
}

// Helper function to get courier rank based on stars
function getCourierRank(totalStars: number): string {
  for (let i = courierRanks.length - 1; i >= 0; i--) {
    if (totalStars >= courierRanks[i].stars) {
      return courierRanks[i].rank;
    }
  }
  return 'New Courier';
}

// Context Types
interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  accessibility: AccessibilitySettings;
  setAccessibility: (settings: AccessibilitySettings) => void;

  // Helper functions
  getCivilizations: () => Civilization[];
  getMissionsByCivilization: (civilizationId: string) => Mission[];
  getMissionById: (missionId: string) => Mission | undefined;
  getArtifactsByCivilization: (civilizationId: string) => Artifact[];
  getArtifactById: (artifactId: string) => Artifact | undefined;
  getBadgesByCivilization: (civilizationId: string) => Badge[];
  getBadgeById: (badgeId: string) => Badge | undefined;
  getQuizzesByMission: (missionId: string) => Quiz[];
  getKnowledgeCardByMission: (missionId: string) => KnowledgeCard | undefined;
  getNextMission: (currentMissionId: string) => Mission | undefined;
  isMissionUnlocked: (missionId: string) => boolean;
  getProgress: (missionId: string) => 'not_started' | 'in_progress' | 'completed';
  getCivilizationProgress: (civilizationId: string) => { completed: number; total: number };
  getCourierRank: (stars: number) => typeof courierRanks[0];
  getProgressStars: () => number;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

// Provider Component
export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [accessibility, setAccessibility] = React.useState<AccessibilitySettings>(defaultAccessibility);

  // Load saved state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('timeTravelCourier');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_SAVED_STATE', payload: parsed });
      } catch (e) {
        console.log('No saved state found');
      }
    }
  }, []);

  // Save state to localStorage on change
  useEffect(() => {
    if (state.currentProfile) {
      localStorage.setItem('timeTravelCourier', JSON.stringify(state));
    }
  }, [state]);

  // Helper functions
  const getCivilizations = () => civilizations;

  const getMissionsByCivilization = (civilizationId: string) => {
    return missions.filter(m => m.civilization_id === civilizationId);
  };

  const getMissionById = (missionId: string) => {
    return missions.find(m => m.id === missionId);
  };

  const getArtifactsByCivilization = (civilizationId: string) => {
    return artifacts.filter(a => a.civilization_id === civilizationId);
  };

  const getArtifactById = (artifactId: string) => {
    return artifacts.find(a => a.id === artifactId);
  };

  const getBadgesByCivilization = (civilizationId: string) => {
    return badges.filter(b => b.civilization_id === civilizationId);
  };

  const getBadgeById = (badgeId: string) => {
    return badges.find(b => b.id === badgeId);
  };

  const getQuizzesByMission = (missionId: string) => {
    return quizzes.filter(q => q.mission_id === missionId);
  };

  const getKnowledgeCardByMission = (missionId: string) => {
    return knowledgeCards.find(c => c.id === `card-${missionId.replace('-', '-')}`);
  };

  const getNextMission = (currentMissionId: string) => {
    const currentMission = getMissionById(currentMissionId);
    if (!currentMission) return undefined;

    const civMissions = getMissionsByCivilization(currentMission.civilization_id);
    const currentIndex = civMissions.findIndex(m => m.id === currentMissionId);

    if (currentIndex < civMissions.length - 1) {
      return civMissions[currentIndex + 1];
    }
    return undefined;
  };

  const isMissionUnlocked = (missionId: string) => {
    const mission = getMissionById(missionId);
    if (!mission) return false;

    // First mission of each civilization is always unlocked
    if (mission.order_num === 1) return true;

    // Check if previous mission is completed
    const civMissions = getMissionsByCivilization(mission.civilization_id);
    const currentIndex = civMissions.findIndex(m => m.id === missionId);

    if (currentIndex === 0) return true;

    const previousMission = civMissions[currentIndex - 1];
    return state.timelineCards.includes(`card-${previousMission.id}`);
  };

  const getProgress = (missionId: string): 'not_started' | 'in_progress' | 'completed' => {
    if (state.timelineCards.includes(`card-${missionId}`)) {
      return 'completed';
    }
    if (state.currentMission?.id === missionId) {
      return 'in_progress';
    }
    return 'not_started';
  };

  const getCivilizationProgress = (civilizationId: string) => {
    const civMissions = getMissionsByCivilization(civilizationId);
    const completed = civMissions.filter(m =>
      state.timelineCards.includes(`card-${m.id}`)
    ).length;
    return { completed, total: civMissions.length };
  };

  const getCourierRankFn = (stars: number) => {
    for (let i = courierRanks.length - 1; i >= 0; i--) {
      if (stars >= courierRanks[i].stars) {
        return courierRanks[i];
      }
    }
    return courierRanks[0];
  };

  const getProgressStars = () => {
    return state.totalStars;
  };

  const value: GameContextType = {
    state,
    dispatch,
    accessibility,
    setAccessibility,
    getCivilizations,
    getMissionsByCivilization,
    getMissionById,
    getArtifactsByCivilization,
    getArtifactById,
    getBadgesByCivilization,
    getBadgeById,
    getQuizzesByMission,
    getKnowledgeCardByMission,
    getNextMission,
    isMissionUnlocked,
    getProgress,
    getCivilizationProgress,
    getCourierRank: getCourierRankFn,
    getProgressStars
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

// Custom Hook
export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

export { courierRanks };