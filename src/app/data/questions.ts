export interface Question {
  id: string;
  year: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  nasaSource: string;
  videoUrl: string;
  eventTitle?: string;
  videoResources?: {
    title: string;
    url: string;
  }[];
}

// Historical ISS and space exploration questions with video URLs
export const questions: Question[] = [
  // 1958 – NASA Established
  {
    id: '1958-1',
    year: 1958,
    eventTitle: 'NASA Established',
    question: 'Which U.S. President signed the act that created NASA?',
    options: ['Dwight D. Eisenhower', 'Harry S. Truman', 'John F. Kennedy', 'Lyndon B. Johnson'],
    correctAnswer: 0,
    explanation: 'President Dwight D. Eisenhower signed the National Aeronautics and Space Act on July 29, 1958, establishing NASA.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40',
    videoResources: [
      { title: 'The Birth of NASA Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'NASA 60th: How It All Began', url: 'https://www.youtube.com/watch?v=WeA7edXsU40' }
    ]
  },
  {
    id: '1958-2',
    year: 1958,
    eventTitle: 'NASA Established',
    question: 'What was one of NASA\'s first goals?',
    options: ['To explore aeronautics and space beyond Earth', 'To build a Moon base', 'To develop military rockets', 'To compete with China'],
    correctAnswer: 0,
    explanation: 'NASA was created to explore aeronautics and space beyond Earth and consolidate existing space programs.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40',
    videoResources: [
      { title: 'The Birth of NASA Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'NASA 60th: How It All Began', url: 'https://www.youtube.com/watch?v=WeA7edXsU40' }
    ]
  },
  {
    id: '1958-3',
    year: 1958,
    eventTitle: 'NASA Established',
    question: 'Why was NASA created according to the documentary?',
    options: ['To respond to Sputnik and coordinate civilian space efforts', 'To build nuclear weapons', 'To explore the ocean', 'To develop aircraft'],
    correctAnswer: 0,
    explanation: 'NASA was created in response to the Soviet Union\'s launch of Sputnik and to coordinate civilian space exploration efforts.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40',
    videoResources: [
      { title: 'The Birth of NASA Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'NASA 60th: How It All Began', url: 'https://www.youtube.com/watch?v=WeA7edXsU40' }
    ]
  },
  {
    id: '1958-4',
    year: 1958,
    eventTitle: 'NASA Established',
    question: 'What agency did NASA replace or take over space work from?',
    options: ['NACA (National Advisory Committee for Aeronautics)', 'DARPA', 'The Air Force', 'The Navy'],
    correctAnswer: 0,
    explanation: 'NASA took over the work of NACA (National Advisory Committee for Aeronautics) when it was established in 1958.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40',
    videoResources: [
      { title: 'The Birth of NASA Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'NASA 60th: How It All Began', url: 'https://www.youtube.com/watch?v=WeA7edXsU40' }
    ]
  },

  // 1961 – First Human in Space (Yuri Gagarin)
  {
    id: '1961-1',
    year: 1961,
    eventTitle: 'First Human in Space (Yuri Gagarin)',
    question: 'What is the name of the first human to travel into space?',
    options: ['Yuri Gagarin', 'Alan Shepard', 'John Glenn', 'Neil Armstrong'],
    correctAnswer: 0,
    explanation: 'Soviet cosmonaut Yuri Gagarin became the first human in space on April 12, 1961.',
    nasaSource: 'https://history.nasa.gov/sputnik/',
    videoUrl: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8',
    videoResources: [
      { title: 'Yuri Gagarin Became The First Human In Space', url: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8' },
      { title: 'Yuri Gagarin Documentary', url: 'https://www.youtube.com/watch?v=Vj0e-vipy38' }
    ]
  },
  {
    id: '1961-2',
    year: 1961,
    eventTitle: 'First Human in Space (Yuri Gagarin)',
    question: 'How many orbits around Earth did Gagarin complete?',
    options: ['1 orbit', '2 orbits', '3 orbits', '5 orbits'],
    correctAnswer: 0,
    explanation: 'Yuri Gagarin completed just one orbit around Earth during his historic 108-minute flight.',
    nasaSource: 'https://history.nasa.gov/sputnik/',
    videoUrl: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8',
    videoResources: [
      { title: 'Yuri Gagarin Became The First Human In Space', url: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8' },
      { title: 'Yuri Gagarin Documentary', url: 'https://www.youtube.com/watch?v=Vj0e-vipy38' }
    ]
  },
  {
    id: '1961-3',
    year: 1961,
    eventTitle: 'First Human in Space (Yuri Gagarin)',
    question: 'What was the name of Gagarin\'s spacecraft?',
    options: ['Vostok 1', 'Soyuz 1', 'Mercury 1', 'Gemini 1'],
    correctAnswer: 0,
    explanation: 'Gagarin flew aboard the Vostok 1 spacecraft on his historic mission.',
    nasaSource: 'https://history.nasa.gov/sputnik/',
    videoUrl: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8',
    videoResources: [
      { title: 'Yuri Gagarin Became The First Human In Space', url: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8' },
      { title: 'Yuri Gagarin Documentary', url: 'https://www.youtube.com/watch?v=Vj0e-vipy38' }
    ]
  },
  {
    id: '1961-4',
    year: 1961,
    eventTitle: 'First Human in Space (Yuri Gagarin)',
    question: 'Which country sent Yuri Gagarin to space?',
    options: ['Soviet Union', 'United States', 'China', 'France'],
    correctAnswer: 0,
    explanation: 'The Soviet Union launched Gagarin into space, marking a major milestone in the Space Race.',
    nasaSource: 'https://history.nasa.gov/sputnik/',
    videoUrl: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8',
    videoResources: [
      { title: 'Yuri Gagarin Became The First Human In Space', url: 'https://www.youtube.com/watch?v=ZYAp9ktu7P8' },
      { title: 'Yuri Gagarin Documentary', url: 'https://www.youtube.com/watch?v=Vj0e-vipy38' }
    ]
  },

  // 1962 – First American in Orbit (John Glenn)
  {
    id: '1962-1',
    year: 1962,
    eventTitle: 'First American in Orbit (John Glenn)',
    question: 'What American astronaut orbited Earth in 1962?',
    options: ['John Glenn', 'Alan Shepard', 'Gus Grissom', 'Scott Carpenter'],
    correctAnswer: 0,
    explanation: 'John Glenn became the first American to orbit Earth on February 20, 1962, aboard Friendship 7.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0',
    videoResources: [
      { title: 'Friendship 7 – John Glenn Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'John Glenn\'s Historic Orbit', url: 'https://www.youtube.com/watch?v=U4PIBzai4L0' }
    ]
  },
  {
    id: '1962-2',
    year: 1962,
    eventTitle: 'First American in Orbit (John Glenn)',
    question: 'What was the name of Glenn\'s spacecraft?',
    options: ['Friendship 7', 'Liberty Bell 7', 'Aurora 7', 'Sigma 7'],
    correctAnswer: 0,
    explanation: 'John Glenn\'s Mercury spacecraft was named Friendship 7.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0',
    videoResources: [
      { title: 'Friendship 7 – John Glenn Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'John Glenn\'s Historic Orbit', url: 'https://www.youtube.com/watch?v=U4PIBzai4L0' }
    ]
  },
  {
    id: '1962-3',
    year: 1962,
    eventTitle: 'First American in Orbit (John Glenn)',
    question: 'How many orbits did Glenn complete?',
    options: ['3', '1', '5', '7'],
    correctAnswer: 0,
    explanation: 'John Glenn completed 3 orbits around Earth during his historic flight.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0',
    videoResources: [
      { title: 'Friendship 7 – John Glenn Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'John Glenn\'s Historic Orbit', url: 'https://www.youtube.com/watch?v=U4PIBzai4L0' }
    ]
  },
  {
    id: '1962-4',
    year: 1962,
    eventTitle: 'First American in Orbit (John Glenn)',
    question: 'What was the significance of this mission?',
    options: ['First American to orbit Earth', 'First human in space', 'First Moon landing', 'First spacewalk'],
    correctAnswer: 0,
    explanation: 'This mission marked the first time an American astronaut orbited Earth, a crucial milestone in the Space Race.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0',
    videoResources: [
      { title: 'Friendship 7 – John Glenn Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'John Glenn\'s Historic Orbit', url: 'https://www.youtube.com/watch?v=U4PIBzai4L0' }
    ]
  },

  // 1969 – Apollo 11 Moon Landing
  {
    id: '1969-1',
    year: 1969,
    eventTitle: 'Apollo 11 Moon Landing',
    question: 'Who was the first person to step on the Moon?',
    options: ['Neil Armstrong', 'Buzz Aldrin', 'Michael Collins', 'Alan Shepard'],
    correctAnswer: 0,
    explanation: 'Neil Armstrong was the first person to walk on the Moon on July 20, 1969.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg',
    videoResources: [
      { title: 'Apollo 11 Moon Landing Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 11: First Steps on the Moon', url: 'https://www.youtube.com/watch?v=S9HdPiDnPZg' }
    ]
  },
  {
    id: '1969-2',
    year: 1969,
    eventTitle: 'Apollo 11 Moon Landing',
    question: 'Who was the second astronaut to walk on the Moon?',
    options: ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'Pete Conrad'],
    correctAnswer: 0,
    explanation: 'Buzz Aldrin followed Neil Armstrong onto the lunar surface about 20 minutes later.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg',
    videoResources: [
      { title: 'Apollo 11 Moon Landing Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 11: First Steps on the Moon', url: 'https://www.youtube.com/watch?v=S9HdPiDnPZg' }
    ]
  },
  {
    id: '1969-3',
    year: 1969,
    eventTitle: 'Apollo 11 Moon Landing',
    question: 'What was the name of Apollo 11\'s lunar lander?',
    options: ['Eagle', 'Columbia', 'Challenger', 'Intrepid'],
    correctAnswer: 0,
    explanation: 'The lunar module was called Eagle, which landed Armstrong and Aldrin on the Moon.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg',
    videoResources: [
      { title: 'Apollo 11 Moon Landing Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 11: First Steps on the Moon', url: 'https://www.youtube.com/watch?v=S9HdPiDnPZg' }
    ]
  },
  {
    id: '1969-4',
    year: 1969,
    eventTitle: 'Apollo 11 Moon Landing',
    question: 'What did the astronauts plant on the Moon\'s surface?',
    options: ['An American flag', 'A peace symbol', 'A UN flag', 'A time capsule'],
    correctAnswer: 0,
    explanation: 'The astronauts planted an American flag on the Moon\'s surface during their historic mission.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg',
    videoResources: [
      { title: 'Apollo 11 Moon Landing Documentary (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 11: First Steps on the Moon', url: 'https://www.youtube.com/watch?v=S9HdPiDnPZg' }
    ]
  },

  // 1970 – Apollo 13
  {
    id: '1970-1',
    year: 1970,
    eventTitle: 'Apollo 13',
    question: 'What famous phrase was reported to mission control?',
    options: ['"Houston, we\'ve had a problem."', '"Houston, we have landed."', '"The Eagle has landed."', '"All systems go."'],
    correctAnswer: 0,
    explanation: 'Commander Jim Lovell reported "Houston, we\'ve had a problem" after an oxygen tank explosion.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ',
    videoResources: [
      { title: 'Apollo 13: The Mission of Survival (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 13: Houston, We\'ve Had a Problem', url: 'https://www.youtube.com/watch?v=ry55--J4_VQ' }
    ]
  },
  {
    id: '1970-2',
    year: 1970,
    eventTitle: 'Apollo 13',
    question: 'Did Apollo 13 land on the Moon?',
    options: ['No', 'Yes', 'Partially', 'Only the lunar module landed'],
    correctAnswer: 0,
    explanation: 'Apollo 13 was aborted and did not land on the Moon due to the oxygen tank explosion.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ',
    videoResources: [
      { title: 'Apollo 13: The Mission of Survival (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 13: Houston, We\'ve Had a Problem', url: 'https://www.youtube.com/watch?v=ry55--J4_VQ' }
    ]
  },
  {
    id: '1970-3',
    year: 1970,
    eventTitle: 'Apollo 13',
    question: 'What was the main technical problem?',
    options: ['Oxygen tank explosion', 'Engine failure', 'Computer malfunction', 'Solar panel damage'],
    correctAnswer: 0,
    explanation: 'An oxygen tank in the service module exploded, crippling the spacecraft.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ',
    videoResources: [
      { title: 'Apollo 13: The Mission of Survival (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 13: Houston, We\'ve Had a Problem', url: 'https://www.youtube.com/watch?v=ry55--J4_VQ' }
    ]
  },
  {
    id: '1970-4',
    year: 1970,
    eventTitle: 'Apollo 13',
    question: 'What spacecraft was used as a "lifeboat" for survival?',
    options: ['The Lunar Module', 'The Command Module', 'The Service Module', 'A rescue shuttle'],
    correctAnswer: 0,
    explanation: 'The Lunar Module Aquarius served as a lifeboat to bring the crew home safely.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ',
    videoResources: [
      { title: 'Apollo 13: The Mission of Survival (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo 13: Houston, We\'ve Had a Problem', url: 'https://www.youtube.com/watch?v=ry55--J4_VQ' }
    ]
  },

  // 1975 – Apollo-Soyuz Test Project
  {
    id: '1975-1',
    year: 1975,
    eventTitle: 'Apollo-Soyuz Test Project',
    question: 'What was unique about the Apollo-Soyuz mission?',
    options: ['First international space mission', 'First Moon landing', 'First Mars mission', 'First spacewalk'],
    correctAnswer: 0,
    explanation: 'The Apollo-Soyuz Test Project was the first joint U.S.-Soviet space mission.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo-soyuz/astp-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=k6JHaBVySTA',
    videoResources: [
      { title: 'Apollo-Soyuz Test Project (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo-Soyuz Handshake in Space', url: 'https://www.youtube.com/watch?v=k6JHaBVySTA' }
    ]
  },
  {
    id: '1975-2',
    year: 1975,
    eventTitle: 'Apollo-Soyuz Test Project',
    question: 'Which two countries participated?',
    options: ['United States and Soviet Union', 'United States and China', 'Soviet Union and Europe', 'United States and Japan'],
    correctAnswer: 0,
    explanation: 'This mission marked improved relations between the US and USSR during the Cold War.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo-soyuz/astp-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=k6JHaBVySTA',
    videoResources: [
      { title: 'Apollo-Soyuz Test Project (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo-Soyuz Handshake in Space', url: 'https://www.youtube.com/watch?v=k6JHaBVySTA' }
    ]
  },
  {
    id: '1975-3',
    year: 1975,
    eventTitle: 'Apollo-Soyuz Test Project',
    question: 'What symbolic action did the crews perform in orbit?',
    options: ['A handshake', 'Exchanged flags', 'Shared a meal', 'Sang together'],
    correctAnswer: 0,
    explanation: 'The American and Soviet crews performed a symbolic handshake in space, representing cooperation.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo-soyuz/astp-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=k6JHaBVySTA',
    videoResources: [
      { title: 'Apollo-Soyuz Test Project (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo-Soyuz Handshake in Space', url: 'https://www.youtube.com/watch?v=k6JHaBVySTA' }
    ]
  },
  {
    id: '1975-4',
    year: 1975,
    eventTitle: 'Apollo-Soyuz Test Project',
    question: 'Why was the mission historically significant?',
    options: ['Showed cooperation during the Cold War', 'Discovered new planets', 'Tested new engines', 'Built a space station'],
    correctAnswer: 0,
    explanation: 'The mission demonstrated that space cooperation was possible even during the Cold War tensions.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo-soyuz/astp-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=k6JHaBVySTA',
    videoResources: [
      { title: 'Apollo-Soyuz Test Project (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Apollo-Soyuz Handshake in Space', url: 'https://www.youtube.com/watch?v=k6JHaBVySTA' }
    ]
  },

  // 1981 – First Space Shuttle (Columbia)
  {
    id: '1981-1',
    year: 1981,
    eventTitle: 'First Space Shuttle (Columbia)',
    question: 'What was the name of the first space shuttle?',
    options: ['Columbia', 'Discovery', 'Atlantis', 'Endeavour'],
    correctAnswer: 0,
    explanation: 'Space Shuttle Columbia launched on STS-1 on April 12, 1981.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts001/mission_sts001.html',
    videoUrl: 'https://www.youtube.com/watch?v=OnoNITE-CLc',
    videoResources: [
      { title: 'STS-1: First Shuttle Flight (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'First Space Shuttle Launch 1981', url: 'https://www.youtube.com/watch?v=OnoNITE-CLc' }
    ]
  },
  {
    id: '1981-2',
    year: 1981,
    eventTitle: 'First Space Shuttle (Columbia)',
    question: 'Who were the two astronauts on board STS-1?',
    options: ['John Young and Robert Crippen', 'Neil Armstrong and Buzz Aldrin', 'Alan Shepard and John Glenn', 'Jim Lovell and Fred Haise'],
    correctAnswer: 0,
    explanation: 'John Young commanded STS-1 with pilot Robert Crippen.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts001/mission_sts001.html',
    videoUrl: 'https://www.youtube.com/watch?v=OnoNITE-CLc',
    videoResources: [
      { title: 'STS-1: First Shuttle Flight (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'First Space Shuttle Launch 1981', url: 'https://www.youtube.com/watch?v=OnoNITE-CLc' }
    ]
  },
  {
    id: '1981-3',
    year: 1981,
    eventTitle: 'First Space Shuttle (Columbia)',
    question: 'How was the shuttle different from earlier rockets?',
    options: ['Reusable, landed like a plane', 'Faster speed', 'Larger crew capacity', 'Solar powered'],
    correctAnswer: 0,
    explanation: 'The Space Shuttle was revolutionary because it was reusable and could land like an airplane.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts001/mission_sts001.html',
    videoUrl: 'https://www.youtube.com/watch?v=OnoNITE-CLc',
    videoResources: [
      { title: 'STS-1: First Shuttle Flight (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'First Space Shuttle Launch 1981', url: 'https://www.youtube.com/watch?v=OnoNITE-CLc' }
    ]
  },
  {
    id: '1981-4',
    year: 1981,
    eventTitle: 'First Space Shuttle (Columbia)',
    question: 'What type of missions did the shuttle program enable?',
    options: ['Satellite launches, space station assembly, experiments', 'Moon landings', 'Mars missions', 'Deep space exploration'],
    correctAnswer: 0,
    explanation: 'The shuttle enabled satellite deployment, space station construction, and scientific experiments in orbit.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts001/mission_sts001.html',
    videoUrl: 'https://www.youtube.com/watch?v=OnoNITE-CLc',
    videoResources: [
      { title: 'STS-1: First Shuttle Flight (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'First Space Shuttle Launch 1981', url: 'https://www.youtube.com/watch?v=OnoNITE-CLc' }
    ]
  },

  // 1986 – Challenger Disaster
  {
    id: '1986-1',
    year: 1986,
    eventTitle: 'Challenger Disaster',
    question: 'How many astronauts lost their lives in the Challenger tragedy?',
    options: ['7', '5', '6', '8'],
    correctAnswer: 0,
    explanation: 'Seven astronauts lost their lives when Challenger broke apart 73 seconds after launch on January 28, 1986.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/archives/sts-51L.html',
    videoUrl: 'https://www.youtube.com/watch?v=fSTrmJtHLFU',
    videoResources: [
      { title: 'Challenger Disaster Explained (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Challenger Disaster 1986', url: 'https://www.youtube.com/watch?v=fSTrmJtHLFU' }
    ]
  },
  {
    id: '1986-2',
    year: 1986,
    eventTitle: 'Challenger Disaster',
    question: 'What caused the Challenger explosion?',
    options: ['O-ring failure in the solid rocket booster', 'Engine malfunction', 'Computer error', 'Fuel leak'],
    correctAnswer: 0,
    explanation: 'Cold weather caused an O-ring seal to fail in the solid rocket booster, leading to the disaster.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/archives/sts-51L.html',
    videoUrl: 'https://www.youtube.com/watch?v=fSTrmJtHLFU',
    videoResources: [
      { title: 'Challenger Disaster Explained (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Challenger Disaster 1986', url: 'https://www.youtube.com/watch?v=fSTrmJtHLFU' }
    ]
  },
  {
    id: '1986-3',
    year: 1986,
    eventTitle: 'Challenger Disaster',
    question: 'Why was the mission especially notable to the public?',
    options: ['Included teacher Christa McAuliffe', 'First civilian in space', 'Live TV broadcast only', 'Student experiments onboard'],
    correctAnswer: 0,
    explanation: 'The mission included Christa McAuliffe, who was selected to be the first teacher in space.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/archives/sts-51L.html',
    videoUrl: 'https://www.youtube.com/watch?v=fSTrmJtHLFU',
    videoResources: [
      { title: 'Challenger Disaster Explained (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Challenger Disaster 1986', url: 'https://www.youtube.com/watch?v=fSTrmJtHLFU' }
    ]
  },
  {
    id: '1986-4',
    year: 1986,
    eventTitle: 'Challenger Disaster',
    question: 'What was one major outcome of the disaster?',
    options: ['Stronger safety regulations', 'End of shuttle program', 'Ban on civilian astronauts', 'Switch to unmanned missions'],
    correctAnswer: 0,
    explanation: 'NASA implemented comprehensive safety improvements and redesigned the solid rocket boosters.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/archives/sts-51L.html',
    videoUrl: 'https://www.youtube.com/watch?v=fSTrmJtHLFU',
    videoResources: [
      { title: 'Challenger Disaster Explained (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Challenger Disaster 1986', url: 'https://www.youtube.com/watch?v=fSTrmJtHLFU' }
    ]
  },

  // 1990 – Hubble Space Telescope
  {
    id: '1990-1',
    year: 1990,
    eventTitle: 'Hubble Space Telescope',
    question: 'What kind of telescope is Hubble?',
    options: ['Space-based observatory', 'Ground telescope', 'Radio telescope', 'X-ray telescope'],
    correctAnswer: 0,
    explanation: 'Hubble is a space-based optical observatory orbiting Earth, providing unprecedented views of the universe.',
    nasaSource: 'https://www.nasa.gov/mission_pages/hubble/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=9Jq085fZ0f0',
    videoResources: [
      { title: 'Hubble: Eye on the Universe (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'The Story of Hubble Telescope', url: 'https://www.youtube.com/watch?v=9Jq085fZ0f0' }
    ]
  },
  {
    id: '1990-2',
    year: 1990,
    eventTitle: 'Hubble Space Telescope',
    question: 'What problem did Hubble have after launch?',
    options: ['Blurry images from a mirror defect', 'Power failure', 'Communication loss', 'Orbit decay'],
    correctAnswer: 0,
    explanation: 'Hubble\'s primary mirror had a spherical aberration, causing blurry images until it was repaired.',
    nasaSource: 'https://www.nasa.gov/mission_pages/hubble/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=9Jq085fZ0f0',
    videoResources: [
      { title: 'Hubble: Eye on the Universe (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'The Story of Hubble Telescope', url: 'https://www.youtube.com/watch?v=9Jq085fZ0f0' }
    ]
  },
  {
    id: '1990-3',
    year: 1990,
    eventTitle: 'Hubble Space Telescope',
    question: 'How was Hubble repaired?',
    options: ['Astronauts fixed it during a spacewalk in 1993', 'Remote software update', 'Brought back to Earth', 'Replaced with new telescope'],
    correctAnswer: 0,
    explanation: 'In December 1993, astronauts installed corrective optics during a servicing mission.',
    nasaSource: 'https://www.nasa.gov/mission_pages/hubble/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=9Jq085fZ0f0',
    videoResources: [
      { title: 'Hubble: Eye on the Universe (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'The Story of Hubble Telescope', url: 'https://www.youtube.com/watch?v=9Jq085fZ0f0' }
    ]
  },
  {
    id: '1990-4',
    year: 1990,
    eventTitle: 'Hubble Space Telescope',
    question: 'What has Hubble revealed to scientists?',
    options: ['Galaxies, nebulae, and distant universe images', 'Life on Mars', 'New planets in our solar system', 'Asteroid composition'],
    correctAnswer: 0,
    explanation: 'Hubble has provided stunning images of distant galaxies, nebulae, and helped determine the age of the universe.',
    nasaSource: 'https://www.nasa.gov/mission_pages/hubble/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=9Jq085fZ0f0',
    videoResources: [
      { title: 'Hubble: Eye on the Universe (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'The Story of Hubble Telescope', url: 'https://www.youtube.com/watch?v=9Jq085fZ0f0' }
    ]
  },

  // 1996 – Mars Pathfinder Launch
  {
    id: '1996-1',
    year: 1996,
    eventTitle: 'Mars Pathfinder Launch',
    question: 'What was the name of the rover carried by Mars Pathfinder?',
    options: ['Sojourner', 'Spirit', 'Opportunity', 'Curiosity'],
    correctAnswer: 0,
    explanation: 'Sojourner was the first successful Mars rover, part of the Mars Pathfinder mission.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mars-pathfinder/',
    videoUrl: 'https://www.youtube.com/watch?v=NwppEM2IJ0c',
    videoResources: [
      { title: 'Mars Pathfinder Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Mars Pathfinder Documentary', url: 'https://www.youtube.com/watch?v=NwppEM2IJ0c' }
    ]
  },
  {
    id: '1996-2',
    year: 1996,
    eventTitle: 'Mars Pathfinder Launch',
    question: 'What planet did Pathfinder explore?',
    options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
    correctAnswer: 0,
    explanation: 'Mars Pathfinder landed on Mars on July 4, 1997, after launching in December 1996.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mars-pathfinder/',
    videoUrl: 'https://www.youtube.com/watch?v=NwppEM2IJ0c',
    videoResources: [
      { title: 'Mars Pathfinder Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Mars Pathfinder Documentary', url: 'https://www.youtube.com/watch?v=NwppEM2IJ0c' }
    ]
  },
  {
    id: '1996-3',
    year: 1996,
    eventTitle: 'Mars Pathfinder Launch',
    question: 'Why was Sojourner historically important?',
    options: ['First successful Mars rover', 'Largest Mars rover', 'Fastest Mars rover', 'Only solar-powered rover'],
    correctAnswer: 0,
    explanation: 'Sojourner was the first wheeled vehicle to successfully operate on another planet.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mars-pathfinder/',
    videoUrl: 'https://www.youtube.com/watch?v=NwppEM2IJ0c',
    videoResources: [
      { title: 'Mars Pathfinder Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Mars Pathfinder Documentary', url: 'https://www.youtube.com/watch?v=NwppEM2IJ0c' }
    ]
  },
  {
    id: '1996-4',
    year: 1996,
    eventTitle: 'Mars Pathfinder Launch',
    question: 'How did Sojourner move around the surface?',
    options: ['On small six-wheeled design', 'Hovering propellers', 'Tracks like a tank', 'Four legs walking'],
    correctAnswer: 0,
    explanation: 'Sojourner used a six-wheeled rocker-bogie system to navigate the Martian terrain.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mars-pathfinder/',
    videoUrl: 'https://www.youtube.com/watch?v=NwppEM2IJ0c',
    videoResources: [
      { title: 'Mars Pathfinder Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Mars Pathfinder Documentary', url: 'https://www.youtube.com/watch?v=NwppEM2IJ0c' }
    ]
  },

  // 2003 – Columbia Disaster
  {
    id: '2003-1',
    year: 2003,
    eventTitle: 'Columbia Disaster',
    question: 'How many astronauts were lost in the Columbia tragedy?',
    options: ['7', '5', '6', '8'],
    correctAnswer: 0,
    explanation: 'Seven astronauts lost their lives when Columbia disintegrated during re-entry on February 1, 2003.',
    nasaSource: 'https://www.nasa.gov/columbia/',
    videoUrl: 'https://www.youtube.com/watch?v=FrDYkk2uHL8',
    videoResources: [
      { title: 'Columbia STS-107 Remembered (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Columbia Disaster', url: 'https://www.youtube.com/watch?v=FrDYkk2uHL8' }
    ]
  },
  {
    id: '2003-2',
    year: 2003,
    eventTitle: 'Columbia Disaster',
    question: 'What caused Columbia to disintegrate during re-entry?',
    options: ['Damaged thermal protection tiles', 'Engine failure', 'Computer malfunction', 'Fuel explosion'],
    correctAnswer: 0,
    explanation: 'A piece of foam insulation struck the wing during launch, damaging the thermal protection system.',
    nasaSource: 'https://www.nasa.gov/columbia/',
    videoUrl: 'https://www.youtube.com/watch?v=FrDYkk2uHL8',
    videoResources: [
      { title: 'Columbia STS-107 Remembered (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Columbia Disaster', url: 'https://www.youtube.com/watch?v=FrDYkk2uHL8' }
    ]
  },
  {
    id: '2003-3',
    year: 2003,
    eventTitle: 'Columbia Disaster',
    question: 'What mission designation was Columbia\'s last?',
    options: ['STS-107', 'STS-51L', 'STS-1', 'STS-135'],
    correctAnswer: 0,
    explanation: 'STS-107 was Columbia\'s 28th and final mission, focused on scientific research.',
    nasaSource: 'https://www.nasa.gov/columbia/',
    videoUrl: 'https://www.youtube.com/watch?v=FrDYkk2uHL8',
    videoResources: [
      { title: 'Columbia STS-107 Remembered (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Columbia Disaster', url: 'https://www.youtube.com/watch?v=FrDYkk2uHL8' }
    ]
  },
  {
    id: '2003-4',
    year: 2003,
    eventTitle: 'Columbia Disaster',
    question: 'What safety lessons did NASA learn from Columbia?',
    options: ['Better inspections and launch monitoring', 'Faster flights', 'Smaller crews', 'Different fuel types'],
    correctAnswer: 0,
    explanation: 'NASA implemented enhanced inspection procedures and launch debris monitoring after the disaster.',
    nasaSource: 'https://www.nasa.gov/columbia/',
    videoUrl: 'https://www.youtube.com/watch?v=FrDYkk2uHL8',
    videoResources: [
      { title: 'Columbia STS-107 Remembered (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Space Shuttle Columbia Disaster', url: 'https://www.youtube.com/watch?v=FrDYkk2uHL8' }
    ]
  },

  // 2011 – End of Shuttle Program
  {
    id: '2011-1',
    year: 2011,
    eventTitle: 'End of Shuttle Program',
    question: 'What was the name of the final shuttle to fly?',
    options: ['Atlantis', 'Discovery', 'Endeavour', 'Columbia'],
    correctAnswer: 0,
    explanation: 'Space Shuttle Atlantis flew the final mission, STS-135, in July 2011.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts135/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=Jb4prVsXkZU',
    videoResources: [
      { title: 'Space Shuttle Program Ends (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Final Space Shuttle Launch Atlantis', url: 'https://www.youtube.com/watch?v=Jb4prVsXkZU' }
    ]
  },
  {
    id: '2011-2',
    year: 2011,
    eventTitle: 'End of Shuttle Program',
    question: 'How many total shuttle flights were made during the program?',
    options: ['135', '100', '150', '200'],
    correctAnswer: 0,
    explanation: 'The Space Shuttle Program completed 135 missions from 1981 to 2011.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts135/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=Jb4prVsXkZU',
    videoResources: [
      { title: 'Space Shuttle Program Ends (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Final Space Shuttle Launch Atlantis', url: 'https://www.youtube.com/watch?v=Jb4prVsXkZU' }
    ]
  },
  {
    id: '2011-3',
    year: 2011,
    eventTitle: 'End of Shuttle Program',
    question: 'Why was the shuttle program retired?',
    options: ['High costs and safety concerns', 'Lack of missions', 'Outdated technology only', 'International agreements'],
    correctAnswer: 0,
    explanation: 'The program was retired due to high operating costs, safety concerns, and aging fleet.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts135/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=Jb4prVsXkZU',
    videoResources: [
      { title: 'Space Shuttle Program Ends (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Final Space Shuttle Launch Atlantis', url: 'https://www.youtube.com/watch?v=Jb4prVsXkZU' }
    ]
  },
  {
    id: '2011-4',
    year: 2011,
    eventTitle: 'End of Shuttle Program',
    question: 'What program followed after the shuttle era?',
    options: ['Commercial crew partnerships & Orion', 'Apollo program', 'Gemini program', 'Skylab'],
    correctAnswer: 0,
    explanation: 'NASA partnered with commercial companies like SpaceX and developed the Orion spacecraft.',
    nasaSource: 'https://www.nasa.gov/mission_pages/shuttle/shuttlemissions/sts135/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=Jb4prVsXkZU',
    videoResources: [
      { title: 'Space Shuttle Program Ends (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Final Space Shuttle Launch Atlantis', url: 'https://www.youtube.com/watch?v=Jb4prVsXkZU' }
    ]
  },

  // 2015 – Pluto Flyby (New Horizons)
  {
    id: '2015-1',
    year: 2015,
    eventTitle: 'Pluto Flyby (New Horizons)',
    question: 'What spacecraft flew by Pluto in 2015?',
    options: ['New Horizons', 'Voyager 1', 'Cassini', 'Pioneer 10'],
    correctAnswer: 0,
    explanation: 'NASA\'s New Horizons spacecraft made the first close flyby of Pluto on July 14, 2015.',
    nasaSource: 'https://www.nasa.gov/mission_pages/newhorizons/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=pR7E0CuW3X4',
    videoResources: [
      { title: 'New Horizons: Pluto Flyby (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'New Horizons at Pluto', url: 'https://www.youtube.com/watch?v=pR7E0CuW3X4' }
    ]
  },
  {
    id: '2015-2',
    year: 2015,
    eventTitle: 'Pluto Flyby (New Horizons)',
    question: 'What probe sent the first close-up pictures of Pluto?',
    options: ['New Horizons', 'Hubble Telescope', 'Voyager 2', 'Dawn'],
    correctAnswer: 0,
    explanation: 'New Horizons transmitted the first detailed, close-up images of Pluto\'s surface.',
    nasaSource: 'https://www.nasa.gov/mission_pages/newhorizons/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=pR7E0CuW3X4',
    videoResources: [
      { title: 'New Horizons: Pluto Flyby (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'New Horizons at Pluto', url: 'https://www.youtube.com/watch?v=pR7E0CuW3X4' }
    ]
  },
  {
    id: '2015-3',
    year: 2015,
    eventTitle: 'Pluto Flyby (New Horizons)',
    question: 'What did the images reveal about Pluto\'s surface?',
    options: ['Mountains of ice and smooth plains', 'Active volcanoes', 'Liquid water oceans', 'Dense atmosphere'],
    correctAnswer: 0,
    explanation: 'New Horizons revealed ice mountains and smooth plains on Pluto, surprising scientists.',
    nasaSource: 'https://www.nasa.gov/mission_pages/newhorizons/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=pR7E0CuW3X4',
    videoResources: [
      { title: 'New Horizons: Pluto Flyby (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'New Horizons at Pluto', url: 'https://www.youtube.com/watch?v=pR7E0CuW3X4' }
    ]
  },
  {
    id: '2015-4',
    year: 2015,
    eventTitle: 'Pluto Flyby (New Horizons)',
    question: 'Why was the flyby historic?',
    options: ['First close-up exploration of Pluto', 'First landing on Pluto', 'Discovered new moons', 'Found alien life'],
    correctAnswer: 0,
    explanation: 'This was humanity\'s first close-up look at Pluto and the Kuiper Belt region.',
    nasaSource: 'https://www.nasa.gov/mission_pages/newhorizons/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=pR7E0CuW3X4',
    videoResources: [
      { title: 'New Horizons: Pluto Flyby (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'New Horizons at Pluto', url: 'https://www.youtube.com/watch?v=pR7E0CuW3X4' }
    ]
  },

  // 2020 – SpaceX Crew Dragon
  {
    id: '2020-1',
    year: 2020,
    eventTitle: 'SpaceX Crew Dragon',
    question: 'What was special about Crew Dragon in 2020?',
    options: ['First commercial spacecraft to carry astronauts', 'First reusable rocket', 'First Moon mission', 'First Mars mission'],
    correctAnswer: 0,
    explanation: 'SpaceX Crew Dragon became the first commercial spacecraft to carry NASA astronauts to the ISS.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4',
    videoResources: [
      { title: 'SpaceX Crew Dragon Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'SpaceX Crew Dragon Demo-2', url: 'https://www.youtube.com/watch?v=xY96v0OIcK4' }
    ]
  },
  {
    id: '2020-2',
    year: 2020,
    eventTitle: 'SpaceX Crew Dragon',
    question: 'Which company developed Crew Dragon?',
    options: ['SpaceX', 'Boeing', 'Blue Origin', 'Virgin Galactic'],
    correctAnswer: 0,
    explanation: 'SpaceX, founded by Elon Musk, developed the Crew Dragon spacecraft.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4',
    videoResources: [
      { title: 'SpaceX Crew Dragon Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'SpaceX Crew Dragon Demo-2', url: 'https://www.youtube.com/watch?v=xY96v0OIcK4' }
    ]
  },
  {
    id: '2020-3',
    year: 2020,
    eventTitle: 'SpaceX Crew Dragon',
    question: 'Who were the two astronauts on the first Crew Dragon mission?',
    options: ['Bob Behnken & Doug Hurley', 'Chris Cassidy & Ivan Vagner', 'Jessica Meir & Christina Koch', 'Shannon Walker & Victor Glover'],
    correctAnswer: 0,
    explanation: 'NASA astronauts Bob Behnken and Doug Hurley flew on the Demo-2 mission to the ISS.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4',
    videoResources: [
      { title: 'SpaceX Crew Dragon Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'SpaceX Crew Dragon Demo-2', url: 'https://www.youtube.com/watch?v=xY96v0OIcK4' }
    ]
  },
  {
    id: '2020-4',
    year: 2020,
    eventTitle: 'SpaceX Crew Dragon',
    question: 'From which launch site did Crew Dragon lift off?',
    options: ['Kennedy Space Center', 'Cape Canaveral', 'Vandenberg', 'Johnson Space Center'],
    correctAnswer: 0,
    explanation: 'Crew Dragon launched from Launch Complex 39A at Kennedy Space Center in Florida.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4',
    videoResources: [
      { title: 'SpaceX Crew Dragon Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'SpaceX Crew Dragon Demo-2', url: 'https://www.youtube.com/watch?v=xY96v0OIcK4' }
    ]
  },

  // 2021 – James Webb Space Telescope
  {
    id: '2021-1',
    year: 2021,
    eventTitle: 'James Webb Space Telescope',
    question: 'What type of light does JWST primarily observe?',
    options: ['Infrared', 'Visible', 'Ultraviolet', 'X-ray'],
    correctAnswer: 0,
    explanation: 'The James Webb Space Telescope is optimized for infrared observations of the universe.',
    nasaSource: 'https://www.nasa.gov/mission_pages/webb/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=7nT7JGZdPmY',
    videoResources: [
      { title: 'James Webb Telescope Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'James Webb Telescope Explained', url: 'https://www.youtube.com/watch?v=7nT7JGZdPmY' }
    ]
  },
  {
    id: '2021-2',
    year: 2021,
    eventTitle: 'James Webb Space Telescope',
    question: 'How large is JWST\'s primary mirror?',
    options: ['6.5 meters', '4.5 meters', '8.5 meters', '2.4 meters'],
    correctAnswer: 0,
    explanation: 'JWST\'s primary mirror is 6.5 meters in diameter, much larger than Hubble\'s 2.4-meter mirror.',
    nasaSource: 'https://www.nasa.gov/mission_pages/webb/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=7nT7JGZdPmY',
    videoResources: [
      { title: 'James Webb Telescope Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'James Webb Telescope Explained', url: 'https://www.youtube.com/watch?v=7nT7JGZdPmY' }
    ]
  },
  {
    id: '2021-3',
    year: 2021,
    eventTitle: 'James Webb Space Telescope',
    question: 'Where is JWST positioned in space?',
    options: ['At L2 point', 'Earth orbit', 'Moon orbit', 'Mars orbit'],
    correctAnswer: 0,
    explanation: 'JWST orbits the L2 Lagrange point, about 1.5 million kilometers from Earth.',
    nasaSource: 'https://www.nasa.gov/mission_pages/webb/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=7nT7JGZdPmY',
    videoResources: [
      { title: 'James Webb Telescope Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'James Webb Telescope Explained', url: 'https://www.youtube.com/watch?v=7nT7JGZdPmY' }
    ]
  },
  {
    id: '2021-4',
    year: 2021,
    eventTitle: 'James Webb Space Telescope',
    question: 'What is one of the telescope\'s main goals?',
    options: ['To study the first galaxies and exoplanets', 'To monitor Earth\'s climate', 'To track asteroids', 'To communicate with aliens'],
    correctAnswer: 0,
    explanation: 'JWST aims to study the first galaxies, star formation, and characterize exoplanet atmospheres.',
    nasaSource: 'https://www.nasa.gov/mission_pages/webb/main/index.html',
    videoUrl: 'https://www.youtube.com/watch?v=7nT7JGZdPmY',
    videoResources: [
      { title: 'James Webb Telescope Launch (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'James Webb Telescope Explained', url: 'https://www.youtube.com/watch?v=7nT7JGZdPmY' }
    ]
  },

  // 2022 – Artemis I (Return to the Moon Era)
  {
    id: '2022-1',
    year: 2022,
    eventTitle: 'Artemis I (Return to the Moon Era)',
    question: 'Did Artemis I carry astronauts?',
    options: ['No, it was uncrewed', 'Yes, 2 astronauts', 'Yes, 4 astronauts', 'Yes, 6 astronauts'],
    correctAnswer: 0,
    explanation: 'Artemis I was an uncrewed test flight to validate systems before future crewed missions.',
    nasaSource: 'https://www.nasa.gov/artemis-1',
    videoUrl: 'https://www.youtube.com/watch?v=CMLD0Lnj55g',
    videoResources: [
      { title: 'Artemis I Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Artemis I Launch to the Moon', url: 'https://www.youtube.com/watch?v=CMLD0Lnj55g' }
    ]
  },
  {
    id: '2022-2',
    year: 2022,
    eventTitle: 'Artemis I (Return to the Moon Era)',
    question: 'What rocket launched Artemis I?',
    options: ['Space Launch System (SLS)', 'Falcon Heavy', 'Saturn V', 'Delta IV Heavy'],
    correctAnswer: 0,
    explanation: 'NASA\'s Space Launch System (SLS) is the most powerful rocket ever built.',
    nasaSource: 'https://www.nasa.gov/artemis-1',
    videoUrl: 'https://www.youtube.com/watch?v=CMLD0Lnj55g',
    videoResources: [
      { title: 'Artemis I Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Artemis I Launch to the Moon', url: 'https://www.youtube.com/watch?v=CMLD0Lnj55g' }
    ]
  },
  {
    id: '2022-3',
    year: 2022,
    eventTitle: 'Artemis I (Return to the Moon Era)',
    question: 'What spacecraft orbited the Moon in Artemis I?',
    options: ['Orion', 'Dragon', 'Apollo', 'Gemini'],
    correctAnswer: 0,
    explanation: 'The Orion spacecraft completed a successful test flight around the Moon.',
    nasaSource: 'https://www.nasa.gov/artemis-1',
    videoUrl: 'https://www.youtube.com/watch?v=CMLD0Lnj55g',
    videoResources: [
      { title: 'Artemis I Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Artemis I Launch to the Moon', url: 'https://www.youtube.com/watch?v=CMLD0Lnj55g' }
    ]
  },
  {
    id: '2022-4',
    year: 2022,
    eventTitle: 'Artemis I (Return to the Moon Era)',
    question: 'What was the main purpose of Artemis I?',
    options: ['To test systems for future crewed lunar missions', 'To land on the Moon', 'To build a Moon base', 'To mine lunar resources'],
    correctAnswer: 0,
    explanation: 'Artemis I tested critical systems to ensure safety for future crewed missions to the Moon.',
    nasaSource: 'https://www.nasa.gov/artemis-1',
    videoUrl: 'https://www.youtube.com/watch?v=CMLD0Lnj55g',
    videoResources: [
      { title: 'Artemis I Mission (NASA+)', url: 'https://plus.nasa.gov/' },
      { title: 'Artemis I Launch to the Moon', url: 'https://www.youtube.com/watch?v=CMLD0Lnj55g' }
    ]
  }
];

// Get all available years
export const getAvailableYears = (): number[] => {
  const years = Array.from(new Set(questions.map(q => q.year)));
  return years.sort((a, b) => a - b);
};

// Get questions for a specific year
export const getQuestionsByYear = (year: number): Question[] => {
  return questions.filter(q => q.year === year);
};

// Get a specific question by ID
export const getQuestionById = (id: string): Question | undefined => {
  return questions.find(q => q.id === id);
};
