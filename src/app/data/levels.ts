import { GameLevel } from '../types/game';

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    year: 1998,
    title: "The Beginning: Zarya Module",
    description: "The International Space Station's journey begins with the launch of its first component.",
    content: "On November 20, 1998, the Russian Zarya module became the first component of the International Space Station to reach orbit. This Functional Cargo Block provided power, propulsion, and guidance systems for the early assembly phase. Zarya, meaning 'sunrise' in Russian, marked the dawn of international cooperation in space. The module was built by Russia's Khrunichev State Research and Production Space Center and launched from Baikonur Cosmodrome in Kazakhstan.",
    milestone: "First ISS component launched",
    isUnlocked: true,
    isCompleted: false,
    imageUrl: "https://www.nasa.gov/sites/default/files/thumbnails/image/zarya_fgb.jpg",
    nasaImageId: "zarya_launch_1998",
    cupolaExperience: {
      title: "Launch Site Observation",
      description: "View Baikonur Cosmodrome where the historic launch took place",
      coordinates: { lat: 45.9200, lng: 63.3424 }
    },
    nblTraining: {
      title: "Module Assembly Training", 
      description: "Practice connecting the first ISS modules underwater",
      duration: "4 hours"
    }
  },
  {
    id: 2,
    year: 2000,
    title: "First Crew Arrives",
    description: "Expedition 1 begins permanent human presence aboard the ISS.",
    content: "On November 2, 2000, the first long-duration crew arrived at the International Space Station. Expedition 1, consisting of Commander William Shepherd and Flight Engineers Yuri Gidzenko and Sergei Krikalev, began humanity's permanent presence in low Earth orbit. This historic moment established the ISS as a continuously inhabited laboratory. The crew launched aboard Soyuz TM-31 and docked with the station after a two-day journey.",
    milestone: "Continuous human habitation begins",
    isUnlocked: false,
    isCompleted: false,
    imageUrl: "https://www.nasa.gov/sites/default/files/thumbnails/image/expedition1_crew.jpg",
    nasaImageId: "expedition1_arrival_2000",
    cupolaExperience: {
      title: "Early Station Interior",
      description: "Experience the cramped but functional early ISS configuration",
      coordinates: { lat: 0, lng: 0 }
    },
    nblTraining: {
      title: "Crew Ingress Training",
      description: "Practice entering and operating in early ISS modules",
      duration: "6 hours"
    }
  },
  {
    id: 3,
    year: 2001,
    title: "Destiny Laboratory",
    description: "The addition of the Destiny laboratory module expands scientific capabilities.",
    content: "In February 2001, Space Shuttle Atlantis delivered the Destiny laboratory module to the ISS during mission STS-98. This U.S. laboratory became the primary research facility for American experiments, significantly expanding the station's scientific capabilities. Destiny houses thousands of research investigations in life sciences, physical sciences, and technology demonstrations. The module is 28 feet long and 14 feet wide, providing crucial space for microgravity research.",
    milestone: "Primary U.S. research facility added",
    isUnlocked: false,
    isCompleted: false,
    imageUrl: "https://www.nasa.gov/sites/default/files/thumbnails/image/destiny_lab_installation.jpg",
    nasaImageId: "destiny_installation_2001",
    cupolaExperience: {
      title: "Laboratory Configuration",
      description: "Observe the expanded ISS with new research capabilities",
      coordinates: { lat: 0, lng: 0 }
    },
    nblTraining: {
      title: "Laboratory Operations",
      description: "Practice scientific procedures in underwater lab mockup",
      duration: "5 hours"
    }
  },
  {
    id: 4,
    year: 2005,
    title: "Return to Flight",
    description: "Space Shuttle missions resume after the Columbia tragedy, continuing ISS construction.",
    content: "Following the Columbia accident in 2003, Space Shuttle Discovery returned to flight in July 2005 with mission STS-114. This mission delivered crucial supplies to the ISS and tested new safety procedures. The successful return to flight ensured the continuation of ISS assembly and marked a resilient comeback for human spaceflight.",
    milestone: "Post-Columbia shuttle missions resume",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 5,
    year: 2008,
    title: "Kibo Laboratory",
    description: "Japan's Kibo laboratory brings unique experimental capabilities to the ISS.",
    content: "The Japanese Experiment Module 'Kibo' was completed in 2008, adding the largest laboratory module to the ISS. Kibo features an exposed facility for experiments in the vacuum of space and a robotic arm for external operations. This facility has enabled groundbreaking research in materials science, biology, and Earth observation.",
    milestone: "Largest laboratory module operational",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 6,
    year: 2011,
    title: "End of Shuttle Era",
    description: "The Space Shuttle program concludes, transitioning to new transportation methods.",
    content: "Space Shuttle Atlantis completed the final shuttle mission to the ISS in July 2011 with STS-135. This marked the end of the 30-year Space Shuttle program and transition to Russian Soyuz spacecraft for crew transportation. The shuttle era left behind a fully constructed ISS ready for the next phase of operations.",
    milestone: "Space Shuttle program ends",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 7,
    year: 2015,
    title: "One-Year Mission",
    description: "Scott Kelly and Mikhail Kornienko embark on an unprecedented year-long stay.",
    content: "In March 2015, NASA astronaut Scott Kelly and Roscosmos cosmonaut Mikhail Kornienko began a historic one-year mission aboard the ISS. This extended duration mission provided crucial data about the effects of long-term spaceflight on the human body, essential for future missions to Mars and beyond.",
    milestone: "First one-year ISS mission",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 8,
    year: 2019,
    title: "All-Female Spacewalk",
    description: "Christina Koch and Jessica Meir conduct the first all-female spacewalk.",
    content: "On October 18, 2019, NASA astronauts Christina Koch and Jessica Meir conducted the first all-female spacewalk in history. This 7-hour and 17-minute EVA to replace a failed battery charge/discharge unit marked a significant milestone for women in space exploration and inspired future generations of female astronauts.",
    milestone: "First all-female spacewalk",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 9,
    year: 2020,
    title: "Commercial Crew Era",
    description: "SpaceX Dragon brings American astronaut launches back to U.S. soil.",
    content: "May 30, 2020, marked the beginning of the commercial crew era when SpaceX's Crew Dragon successfully launched NASA astronauts Doug Hurley and Bob Behnken to the ISS. This Demo-2 mission ended nearly a decade of American dependence on Russian Soyuz spacecraft and ushered in a new era of commercial spaceflight.",
    milestone: "Commercial crew flights begin",
    isUnlocked: false,
    isCompleted: false
  },
  {
    id: 10,
    year: 2023,
    title: "25 Years of Excellence",
    description: "Celebrating 25 years of international cooperation and scientific achievement.",
    content: "As of 2023, the International Space Station has been humanity's home in space for 25 years. With over 3,000 research investigations from more than 100 countries, the ISS has advanced our understanding of medicine, materials, Earth science, and astronomy. This partnership demonstrates what's possible when nations work together for the benefit of all humanity.",
    milestone: "25th anniversary celebration",
    isUnlocked: false,
    isCompleted: false
  }
];