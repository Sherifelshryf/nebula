import { TutorialStep } from '../components/TutorialTooltip';

export const homeTutorialSteps: TutorialStep[] = [
  {
    id: 'welcome',
    targetId: 'user-profile-card',
    title: 'Welcome to ISS History Game! 🚀',
    description: 'This is your player profile showing your name, avatar, and user type.',
    position: 'bottom'
  },
  {
    id: 'benefits-btn',
    targetId: 'benefits-button',
    title: 'Benefits Page',
    description: 'Learn what you gain from each feature - Cupola experience, NBL training, and Mini-Labs.',
    position: 'bottom'
  },
  {
    id: 'rules-info',
    targetId: 'rules-info-button',
    title: 'Rules & Info',
    description: 'View game rules, instructions, and helpful information about how to play.',
    position: 'bottom'
  },
  {
    id: 'nbl-challenge',
    targetId: 'nbl-card',
    title: 'NBL Buoyancy Challenge 🎮',
    description: 'Master neutral buoyancy control in this interactive 2D mini-game!',
    position: 'right'
  },
  {
    id: 'cupola',
    targetId: 'cupola-card',
    title: 'ISS Cupola Observatory 🌍',
    description: 'View Earth from space and explore a 3D globe with real NASA satellite data showing 11 important events.',
    position: 'right'
  },
  {
    id: 'mini-labs',
    targetId: 'mini-labs-card',
    title: 'Mini-Labs Section 🔬',
    description: 'Explore two interactive science experiments: "Why is the sky black?" and "Float a coin" - each takes only 1-2 minutes!',
    position: 'right'
  },
  {
    id: 'connect-planets',
    targetId: 'connect-planets-card',
    title: 'Connect The Planets 🎮',
    description: 'Play interactive space games and test your ISS knowledge!',
    position: 'top'
  },
  {
    id: 'mission-progress',
    targetId: 'mission-progress-card',
    title: 'Mission Progress 📊',
    description: 'Track your points, achievements, and overall progress. Complete all missions to earn your certificate!',
    position: 'top'
  }
];

export const cupolaTutorialSteps: TutorialStep[] = [
  {
    id: 'cupola-intro',
    targetId: 'cupola-back-button',
    title: 'Cupola Experience',
    description: 'Use this button to return to the home page at any time.',
    position: 'right'
  },
  {
    id: 'rotate-earth',
    targetId: 'earth-canvas',
    title: 'Rotate the Earth',
    description: 'Click and drag on the Earth to rotate it. Explore different angles and discover NASA events.',
    position: 'top'
  }
];

export const nblTutorialSteps: TutorialStep[] = [
  {
    id: 'nbl-intro',
    targetId: 'nbl-back-button',
    title: 'NBL Training Simulator',
    description: 'Welcome to the Neutral Buoyancy Laboratory simulation!',
    position: 'right'
  },
  {
    id: 'weight-control',
    targetId: 'weight-slider',
    title: 'Weight Control',
    description: 'Adjust the weight to control buoyancy. Weight 0-4: astronaut rises, Weight 5: neutral, Weight 6-10: astronaut sinks.',
    position: 'top'
  },
  {
    id: 'drop-wrench',
    targetId: 'drop-wrench-button',
    title: 'Drop Wrench',
    description: 'Click to drop the wrench into the target zone. Time it right when the astronaut is at the correct position!',
    position: 'top'
  }
];

export const miniLabsTutorialSteps: TutorialStep[] = [
  {
    id: 'mini-labs-intro',
    targetId: 'mini-labs-back-button',
    title: 'Mini-Labs Section',
    description: 'Choose an experiment to explore scientific concepts.',
    position: 'right'
  },
  {
    id: 'float-coin',
    targetId: 'float-coin-card',
    title: 'Floating Coin Experiment',
    description: 'Learn about buoyancy and how objects behave in different environments.',
    position: 'bottom'
  },
  {
    id: 'sky-blue',
    targetId: 'sky-blue-card',
    title: 'Why is the Sky Blue?',
    description: 'Discover Rayleigh scattering and understand atmospheric physics.',
    position: 'bottom'
  }
];

export const gamesTutorialSteps: TutorialStep[] = [
  {
    id: 'games-intro',
    targetId: 'games-back-button',
    title: 'Interactive Games Hub',
    description: 'Return to the home page anytime.',
    position: 'right'
  },
  {
    id: 'earth-spotting',
    targetId: 'earth-spotting-card',
    title: 'Earth Spotting Challenge',
    description: 'Test your ability to identify Earth landmarks from space.',
    position: 'bottom'
  }
];
