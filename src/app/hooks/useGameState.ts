import { useState, useEffect } from 'react';
import { GameState } from '../types/game';

const STORAGE_KEY = 'iss-history-game-progress';

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 1,
    completedLevels: [],
    totalLevels: 10,
    gameStarted: false,
    // Enhanced tracking for achievements
    fastCompletions: 0,
    cupolaUses: 0,
    nblCompletions: 0,
    miniLabsCompleted: 0,
    totalTimeSpent: 0,
    sessionStartTime: Date.now(),
    levelStartTimes: {}
  });

  // Load game state from localStorage on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        setGameState(parsed);
      }
    } catch (error) {
      console.error('Failed to parse saved game state:', error);
    }
  }, []);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }, [gameState]);

  const startGame = () => {
    setGameState(prev => ({ ...prev, gameStarted: true }));
  };

  const completeLevel = (levelId: number, isQuick = false) => {
    setGameState(prev => {
      const levelStartTime = prev.levelStartTimes[levelId];
      const completionTime = levelStartTime ? Date.now() - levelStartTime : 0;
      const isFastCompletion = completionTime < 300000; // 5 minutes
      
      return {
        ...prev,
        completedLevels: prev.completedLevels.includes(levelId) 
          ? prev.completedLevels 
          : [...prev.completedLevels, levelId],
        currentLevel: Math.min(levelId + 1, prev.totalLevels),
        fastCompletions: prev.fastCompletions + (isFastCompletion ? 1 : 0),
        totalTimeSpent: prev.totalTimeSpent + completionTime,
        levelStartTimes: { ...prev.levelStartTimes, [levelId]: undefined }
      };
    });
  };

  const startLevel = (levelId: number) => {
    setGameState(prev => ({
      ...prev,
      levelStartTimes: { ...prev.levelStartTimes, [levelId]: Date.now() }
    }));
  };

  const trackCupolaUse = () => {
    setGameState(prev => ({
      ...prev,
      cupolaUses: prev.cupolaUses + 1
    }));
  };

  const trackNBLCompletion = () => {
    setGameState(prev => ({
      ...prev,
      nblCompletions: prev.nblCompletions + 1
    }));
  };

  const trackMiniLabCompletion = () => {
    setGameState(prev => ({
      ...prev,
      miniLabsCompleted: prev.miniLabsCompleted + 1
    }));
  };

  const resetGame = () => {
    setGameState({
      currentLevel: 1,
      completedLevels: [],
      totalLevels: 10,
      gameStarted: false,
      fastCompletions: 0,
      cupolaUses: 0,
      nblCompletions: 0,
      miniLabsCompleted: 0,
      totalTimeSpent: 0,
      sessionStartTime: Date.now(),
      levelStartTimes: {}
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    gameState,
    startGame,
    completeLevel,
    startLevel,
    trackCupolaUse,
    trackNBLCompletion,
    trackMiniLabCompletion,
    resetGame
  };
}