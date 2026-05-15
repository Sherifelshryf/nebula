export interface GameLevel {
  id: number;
  year: number;
  title: string;
  description: string;
  content: string;
  milestone: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  imageUrl?: string;
  nasaImageId?: string;
  cupolaExperience?: {
    title: string;
    description: string;
    coordinates: { lat: number; lng: number };
  };
  nblTraining?: {
    title: string;
    description: string;
    duration: string;
  };
}

export interface GameState {
  currentLevel: number;
  completedLevels: number[];
  totalLevels: number;
  gameStarted: boolean;
  // Enhanced tracking for achievements
  fastCompletions: number;
  cupolaUses: number;
  nblCompletions: number;
  miniLabsCompleted: number;
  totalTimeSpent: number;
  sessionStartTime: number;
  levelStartTimes: { [levelId: number]: number | undefined };
}