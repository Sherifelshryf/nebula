export interface Planet {
  id: number;
  name: string;
  emoji: string;
  color: string;
  question: string;
  options: string[];
  correctAnswer: number;
  funFact: string;
  nasaImageUrl: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export const PLANETS: Planet[] = [
  {
    id: 1,
    name: 'Mercury',
    emoji: '☿️',
    color: 'from-gray-400 to-gray-600',
    question: 'How long does it take Mercury to orbit the Sun?',
    options: ['88 Earth days', '165 Earth days', '687 Earth days', '365 Earth days'],
    correctAnswer: 0,
    funFact: 'Mercury is the fastest planet, completing an orbit around the Sun in just 88 Earth days! Despite being closest to the Sun, it has ice at its poles.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1603977120304-ed25d9fc9149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFuZXQlMjBtZXJjdXJ5JTIwc3BhY2UlMjBuYXNhfGVufDF8fHx8MTc1ODY2MTczMnww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 2,
    name: 'Venus',
    emoji: '♀️',
    color: 'from-orange-400 to-yellow-500',
    question: 'What makes Venus the hottest planet in our solar system?',
    options: ['It\'s closest to the Sun', 'Thick greenhouse atmosphere', 'Active volcanoes', 'Fast rotation'],
    correctAnswer: 1,
    funFact: 'Venus is hotter than Mercury due to its thick atmosphere of carbon dioxide that traps heat! It rains sulfuric acid there and the surface pressure is 90 times stronger than Earth.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1575238879918-9a746170add0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFuZXQlMjB2ZW51cyUyMHNwYWNlfGVufDF8fHx8MTc1ODYwNzYyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'medium',
    points: 15
  },
  {
    id: 3,
    name: 'Earth',
    emoji: '🌍',
    color: 'from-blue-400 to-green-500',
    question: 'What percentage of Earth\'s surface is covered by water?',
    options: ['61%', '71%', '81%', '91%'],
    correctAnswer: 1,
    funFact: 'About 71% of Earth\'s surface is covered by water! Our planet is the only known place in the universe where life exists, and it has a protective magnetic field that shields us from harmful solar radiation.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1640697687394-d02650d7ecc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU4NjE5MDM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 4,
    name: 'Mars',
    emoji: '🔴',
    color: 'from-red-500 to-orange-600',
    question: 'How many moons does Mars have?',
    options: ['0', '1', '2', '4'],
    correctAnswer: 2,
    funFact: 'Mars has two small moons: Phobos and Deimos! Phobos is gradually spiraling inward and will crash into Mars in about 50 million years. Mars also has the largest volcano in the solar system, Olympus Mons.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1615627121117-e3278bc8b1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcmVkJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NTg2MjA2MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 5,
    name: 'Jupiter',
    emoji: '🪐',
    color: 'from-orange-300 to-red-400',
    question: 'What is Jupiter\'s Great Red Spot?',
    options: ['A volcano', 'A giant storm', 'A moon', 'An impact crater'],
    correctAnswer: 1,
    funFact: 'The Great Red Spot is a giant storm that has been raging for over 400 years! Jupiter has over 80 moons and acts as a "cosmic vacuum cleaner," protecting inner planets from asteroids and comets.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1708257106484-1ae7f3c417c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdXBpdGVyJTIwcGxhbmV0JTIwZ3JlYXQlMjByZWQlMjBzcG90fGVufDF8fHx8MTc1ODY2MTc0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'medium',
    points: 15
  },
  {
    id: 6,
    name: 'Saturn',
    emoji: '🪐',
    color: 'from-yellow-300 to-orange-400',
    question: 'What are Saturn\'s rings primarily made of?',
    options: ['Rock and metal', 'Ice and rock particles', 'Gas and dust', 'Liquid water'],
    correctAnswer: 1,
    funFact: 'Saturn\'s magnificent rings are made of billions of ice and rock particles! Saturn is so light that it would float in water if there were an ocean big enough. It has over 80 moons, including Titan with its thick atmosphere.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1614728563337-e375719c6b87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjdXJ5JTIwcGxhbmV0fGVufDF8fHx8MTc1ODY2MTQzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'medium',
    points: 15
  },
  {
    id: 7,
    name: 'Uranus',
    emoji: '🌀',
    color: 'from-cyan-400 to-blue-500',
    question: 'What makes Uranus unique among the planets?',
    options: ['It has no moons', 'It rotates on its side', 'It has no atmosphere', 'It\'s the hottest planet'],
    correctAnswer: 1,
    funFact: 'Uranus rotates on its side at a 98-degree angle! This means it essentially rolls around the Sun like a ball. It has faint rings and 27 known moons, and one day on Uranus lasts about 17 Earth hours.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1614728563337-e375719c6b87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjdXJ5JTIwcGxhbmV0fGVufDF8fHx8MTc1ODY2MTQzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'hard',
    points: 20
  },
  {
    id: 8,
    name: 'Neptune',
    emoji: '🔵',
    color: 'from-blue-500 to-purple-600',
    question: 'What are the fastest winds in the solar system?',
    options: ['Jupiter\'s storms', 'Neptune\'s winds', 'Saturn\'s atmosphere', 'Venus\'s surface'],
    correctAnswer: 1,
    funFact: 'Neptune has the fastest winds in the solar system, reaching speeds of up to 1,200 mph (2,100 km/h)! It takes 165 Earth years to orbit the Sun, and it has 14 known moons including Triton, which orbits backwards.',
    nasaImageUrl: 'https://images.unsplash.com/photo-1614728563337-e375719c6b87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjdXJ5JTIwcGxhbmV0fGVufDF8fHx8MTc1ODY2MTQzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    difficulty: 'hard',
    points: 20
  }
];

export const RANKS = [
  { name: 'Space Cadet', minPoints: 0, emoji: '👨‍🚀', color: 'text-gray-400' },
  { name: 'Brave Explorer', minPoints: 50, emoji: '🚀', color: 'text-blue-400' },
  { name: 'Planet Hunter', minPoints: 100, emoji: '🔭', color: 'text-purple-400' },
  { name: 'Galaxy Genius', minPoints: 150, emoji: '🌌', color: 'text-yellow-400' },
  { name: 'Universe Master', minPoints: 200, emoji: '⭐', color: 'text-golden-400' }
];