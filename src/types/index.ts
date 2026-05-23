// Time-Travel Courier - Educational History Adventure App
// Database Schema for Supabase

// Child Profile Table
export interface ChildProfile {
  id: string;
  user_id: string;
  nickname: string;
  grade_level: number;
  reading_level: 'simple' | 'medium' | 'advanced';
  avatar_id: string;
  total_stars: number;
  courier_rank: string;
  created_at: string;
  updated_at: string;
}

// User Table
export interface User {
  id: string;
  email: string;
  role: 'parent' | 'teacher' | 'admin';
  created_at: string;
}

// Civilization Table
export interface Civilization {
  id: string;
  name: string;
  description: string;
  map_image: string;
  time_period_label: string;
  unlock_status: boolean;
  color: string;
  icon: string;
}

// Mission Table
export interface Mission {
  id: string;
  civilization_id: string;
  title: string;
  description: string;
  delivery_item: string;
  recipient_name: string;
  recipient_type: string;
  location: string;
  learning_goal: string;
  difficulty_level: number;
  estimated_minutes: number;
  order_num: number;
  image_url: string;
}

// Mission Step Table
export interface MissionStep {
  step_id: string;
  mission_id: string;
  step_order: number;
  step_type: 'dialogue' | 'exploration' | 'minigame' | 'quiz' | 'delivery';
  dialogue_text: string;
  object_id: string;
  mini_game_id: string;
  quiz_id: string;
}

// Artifact Table
export interface Artifact {
  id: string;
  civilization_id: string;
  name: string;
  description: string;
  image_url: string;
  fact_text: string;
  related_mission_id: string;
}

// Progress Table
export interface Progress {
  id: string;
  child_id: string;
  mission_id: string;
  completion_status: 'not_started' | 'in_progress' | 'completed';
  score: number;
  stars_earned: number;
  completed_at: string | null;
}

// Badge Table
export interface Badge {
  id: string;
  name: string;
  description: string;
  image_url: string;
  unlock_rule: string;
  civilization_id: string | null;
}

// Child Badge Table
export interface ChildBadge {
  id: string;
  child_id: string;
  badge_id: string;
  earned_at: string;
}

// Quiz Table
export interface Quiz {
  id: string;
  mission_id: string;
  question_text: string;
  answer_choices: string[];
  correct_answer: string;
  feedback_text: string;
  image_url: string | null;
}

// Knowledge Card
export interface KnowledgeCard {
  id: string;
  civilization: string;
  item: string;
  person: string;
  contribution: string;
  fun_fact: string;
  map_location: string;
  timeline_period: string;
  quiz_question: string;
  quiz_answer: string;
}

// Learning Object (tap-to-learn)
export interface LearningObject {
  id: string;
  civilization_id: string;
  name: string;
  fact_text: string;
  x_position: number;
  y_position: number;
  image_key: string;
}

// Accessibility Settings
export interface AccessibilitySettings {
  narration_enabled: boolean;
  high_contrast: boolean;
  reduced_animation: boolean;
  dyslexia_font: boolean;
  simple_language: boolean;
  no_timed_pressure: boolean;
  low_stimulation: boolean;
}

// Avatar Types
export interface Avatar {
  id: string;
  name: string;
  image_url: string;
  outfit_color: string;
  unlock_level: string;
}

// Mini-game Types
export interface MiniGame {
  id: string;
  type: 'symbol_match' | 'build_path' | 'artifact_sort' | 'timeline_order' | 'decode_message' | 'map_navigation' | 'hidden_object';
  name: string;
  description: string;
  instructions: string;
  data: any;
}

// Game State
export interface GameState {
  currentProfile: ChildProfile | null;
  currentMission: Mission | null;
  currentStep: number;
  collectedItems: string[];
  earnedBadges: string[];
  earnedArtifacts: string[];
  timelineCards: string[];
  totalStars: number;
}

// Parent/Teacher Settings
export interface ParentSettings {
  reading_level: 'simple' | 'medium' | 'advanced';
  narration_on: boolean;
  daily_time_limit: number;
  selected_civilizations: string[];
  fantasy_story_mode: boolean;
}