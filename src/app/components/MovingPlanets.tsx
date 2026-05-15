import { motion } from 'motion/react';
import { useMemo, useEffect, useState } from 'react';

interface Planet {
  id: number;
  name: string;
  size: number;
  color: string;
  glowColor: string;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
  verticalDrift: number;
  rings?: boolean;
  surfaceDetails?: string;
}

export function MovingPlanets() {
  const planets = useMemo(() => {
    // Real solar system planets with scientifically accurate colors - 4x size
    const planetConfigs = [
      {
        name: 'Mercury',
        size: 200, // 4x of 50
        color: 'from-gray-500 via-gray-400 to-gray-600', // Gray, cratered surface
        surfaceDetails: 'from-gray-600/40 to-gray-700/40',
        glowColor: 'rgba(169, 169, 169, 0.4)',
        rings: false,
      },
      {
        name: 'Venus',
        size: 260, // 4x of 65
        color: 'from-yellow-200 via-amber-100 to-yellow-300', // Pale yellowish-white thick atmosphere
        surfaceDetails: 'from-yellow-300/30 to-orange-200/30',
        glowColor: 'rgba(255, 235, 205, 0.5)',
        rings: false,
      },
      {
        name: 'Earth',
        size: 280, // 4x of 70
        color: 'from-blue-500 via-blue-400 to-green-600', // Blue oceans with green continents
        surfaceDetails: 'from-white/40 to-blue-300/40', // Cloud patterns
        glowColor: 'rgba(100, 149, 237, 0.7)',
        rings: false,
      },
      {
        name: 'Mars',
        size: 220, // 4x of 55
        color: 'from-red-500 via-orange-600 to-red-700', // Rusty red from iron oxide
        surfaceDetails: 'from-orange-700/40 to-red-900/40',
        glowColor: 'rgba(205, 92, 92, 0.5)',
        rings: false,
      },
      {
        name: 'Jupiter',
        size: 480, // 4x of 120
        color: 'from-orange-300 via-amber-200 to-red-400', // Orange and brown bands
        surfaceDetails: 'from-amber-600/50 via-orange-400/50 to-red-500/50', // Storm bands
        glowColor: 'rgba(255, 165, 79, 0.7)',
        rings: false,
      },
      {
        name: 'Saturn',
        size: 400, // 4x of 100
        color: 'from-yellow-200 via-amber-100 to-yellow-300', // Pale gold
        surfaceDetails: 'from-yellow-300/30 to-amber-200/30',
        glowColor: 'rgba(255, 223, 128, 0.6)',
        rings: true,
      },
      {
        name: 'Uranus',
        size: 300, // 4x of 75
        color: 'from-cyan-300 via-teal-200 to-cyan-400', // Pale cyan/blue-green
        surfaceDetails: 'from-cyan-400/30 to-teal-300/30',
        glowColor: 'rgba(64, 224, 208, 0.5)',
        rings: false,
      },
      {
        name: 'Neptune',
        size: 288, // 4x of 72
        color: 'from-blue-600 via-blue-500 to-indigo-600', // Deep blue
        surfaceDetails: 'from-blue-700/40 to-indigo-700/40',
        glowColor: 'rgba(65, 105, 225, 0.6)',
        rings: false,
      },
    ];

    return planetConfigs.map((config, index) => ({
      ...config,
      id: index,
      startX: -200, // Start further off-screen due to larger size
      startY: 5 + (index * 12), // Stagger vertically
      duration: 120 + Math.random() * 60, // 120-180 seconds (slow movement)
      delay: index * 3, // 3 seconds apart as requested
      verticalDrift: 15 + Math.random() * 25, // Gentle vertical drift
    }));
  }, []);

  // Planet component that moves horizontally
  const PlanetComponent = ({ planet }: { planet: Planet }) => {
    return (
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: `${planet.startX}%`,
          top: `${planet.startY}%`,
        }}
        animate={{
          x: ['0vw', '110vw'], // Move from left to right across full screen
          y: [
            0,
            planet.verticalDrift,
            -planet.verticalDrift / 2,
            planet.verticalDrift / 2,
            0,
          ], // Gentle vertical drift
        }}
        transition={{
          x: {
            duration: planet.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: planet.delay,
          },
          y: {
            duration: planet.duration / 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: planet.delay,
          },
        }}
      >
        <motion.div
          className="relative opacity-100"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 30 + Math.random() * 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          whileHover={{
            scale: 1.15,
            transition: { duration: 0.3 },
          }}
        >
          {/* Planet outer glow */}
          <div
            className="absolute rounded-full blur-2xl opacity-70"
            style={{
              width: planet.size * 1.5,
              height: planet.size * 1.5,
              left: -planet.size * 0.25,
              top: -planet.size * 0.25,
              background: planet.glowColor,
            }}
          />
          
          {/* Planet middle glow */}
          <div
            className="absolute rounded-full blur-xl opacity-80"
            style={{
              width: planet.size * 1.2,
              height: planet.size * 1.2,
              left: -planet.size * 0.1,
              top: -planet.size * 0.1,
              background: planet.glowColor,
            }}
          />

          {/* Planet body */}
          <div
            className={`rounded-full bg-gradient-to-br ${planet.color} relative border-2 border-white/30 shadow-2xl`}
            style={{
              width: planet.size,
              height: planet.size,
            }}
          >
            {/* Surface details/bands - planet-specific patterns */}
            <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${planet.surfaceDetails} opacity-60`}></div>

            {/* Top lighting highlight */}
            <div className="absolute top-0 left-1/4 w-1/2 h-1/3 rounded-full bg-white/25 blur-lg"></div>

            {/* Bottom shadow */}
            <div className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-full bg-black/25 blur-lg"></div>

            {/* Atmosphere shine effect (top layer) */}
            <div className="absolute inset-0 rounded-full opacity-40">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-transparent via-white/30 to-transparent"></div>
            </div>

            {/* Jupiter's Great Red Spot */}
            {planet.name === 'Jupiter' && (
              <div 
                className="absolute top-1/2 right-1/4 w-1/5 h-1/6 rounded-full bg-red-600/70 border border-red-700/50"
                style={{ transform: 'translate(0, -50%)' }}
              />
            )}

            {/* Earth's clouds */}
            {planet.name === 'Earth' && (
              <>
                <div className="absolute top-1/4 left-1/3 w-1/4 h-1/5 rounded-full bg-white/60 blur-sm"></div>
                <div className="absolute top-2/3 right-1/4 w-1/3 h-1/4 rounded-full bg-white/50 blur-sm"></div>
                <div className="absolute bottom-1/4 left-1/4 w-1/5 h-1/6 rounded-full bg-white/55 blur-sm"></div>
              </>
            )}

            {/* Saturn's rings */}
            {planet.rings && (
              <>
                <div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-8 border-yellow-300/70 rounded-full"
                  style={{
                    width: planet.size * 1.9,
                    height: planet.size * 0.35,
                    boxShadow: '0 0 30px rgba(255, 215, 0, 0.5), inset 0 0 20px rgba(255, 215, 0, 0.3)',
                  }}
                />
                <div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-4 border-amber-200/60 rounded-full"
                  style={{
                    width: planet.size * 2.3,
                    height: planet.size * 0.45,
                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
                  }}
                />
                <div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-2 border-yellow-400/40 rounded-full"
                  style={{
                    width: planet.size * 2.6,
                    height: planet.size * 0.52,
                    boxShadow: '0 0 15px rgba(255, 215, 0, 0.2)',
                  }}
                />
              </>
            )}

            {/* Planet name label */}
            <div 
              className="absolute left-1/2 transform -translate-x-1/2 text-white font-bold opacity-95 bg-black/70 px-4 py-2 rounded-full whitespace-nowrap shadow-xl border-2 border-white/30"
              style={{ 
                bottom: -planet.size * 0.15,
                fontSize: `${Math.max(14, planet.size * 0.06)}px`
              }}
            >
              {planet.name}
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // Comets with long tails - 2 comets
  const Comets = () => (
    <>
      {Array.from({ length: 2 }).map((_, index) => (
        <motion.div
          key={`comet-${index}`}
          className="absolute opacity-25 pointer-events-none"
          style={{
            left: '-10%',
            top: `${25 + index * 40}%`,
          }}
          animate={{
            x: ['0vw', '120vw'],
            y: [0, -80, 40, -15, 0],
          }}
          transition={{
            duration: 100 + index * 30,
            repeat: Infinity,
            ease: 'linear',
            delay: index * 50,
          }}
        >
          {/* Comet head */}
          <div className="relative w-8 h-8 bg-gradient-to-br from-cyan-100 to-blue-300 rounded-full shadow-lg border-2 border-white/40">
            <div className="absolute inset-0 rounded-full bg-white/40 blur-sm"></div>
            <div className="absolute -inset-2 rounded-full bg-cyan-300/30 blur-lg"></div>
          </div>
          {/* Comet tail */}
          <div className="absolute top-1/2 right-full w-80 h-2 -translate-y-1/2">
            <div className="w-full h-full bg-gradient-to-r from-cyan-300 via-blue-200 to-transparent opacity-60 blur-lg"></div>
            <div className="absolute top-0 w-full h-full bg-gradient-to-r from-white via-cyan-100 to-transparent opacity-50 blur-md"></div>
          </div>
        </motion.div>
      ))}
    </>
  );

  // Asteroids - 12 asteroids
  const Asteroids = () => (
    <>
      {Array.from({ length: 12 }).map((_, index) => {
        const size = 8 + Math.random() * 14;
        return (
          <motion.div
            key={`asteroid-${index}`}
            className="absolute bg-gradient-to-br from-gray-600 to-gray-800 rounded-full border border-gray-500/30 opacity-25 pointer-events-none"
            style={{
              width: size,
              height: size,
              left: '-5%',
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: ['0vw', '110vw'],
              y: [0, Math.random() * 80 - 40, Math.random() * 40 - 20, 0],
              rotate: [0, 360, 720],
            }}
            transition={{
              x: {
                duration: 90 + Math.random() * 60,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 60,
              },
              y: {
                duration: 40 + Math.random() * 20,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 20,
              },
              rotate: {
                duration: 20 + Math.random() * 15,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {/* Asteroid texture */}
            <div className="absolute inset-0 rounded-full bg-black/20"></div>
            <div className="absolute top-1/4 left-1/4 w-1/3 h-1/3 rounded-full bg-white/10"></div>
          </motion.div>
        );
      })}
    </>
  );



  // Background stars - 200 stars
  const BackgroundStars = () => (
    <>
      {Array.from({ length: 200 }).map((_, index) => (
        <motion.div
          key={`star-${index}`}
          className="absolute bg-white rounded-full pointer-events-none"
          style={{
            width: Math.random() * 2.5 + 0.5,
            height: Math.random() * 2.5 + 0.5,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.2 + Math.random() * 0.3,
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 4,
          }}
        />
      ))}
    </>
  );

  // Space debris - 6 pieces
  const SpaceDebris = () => (
    <>
      {Array.from({ length: 6 }).map((_, index) => {
        const size = 4 + Math.random() * 6;
        return (
          <motion.div
            key={`debris-${index}`}
            className="absolute bg-gradient-to-br from-orange-600 to-red-700 opacity-20 pointer-events-none"
            style={{
              width: size,
              height: size * 0.6,
              left: '-3%',
              top: `${Math.random() * 100}%`,
              borderRadius: '2px',
            }}
            animate={{
              x: ['0vw', '108vw'],
              y: [0, Math.random() * 60 - 30, Math.random() * 30 - 15, 0],
              rotate: [0, 360, 720, 1080],
            }}
            transition={{
              x: {
                duration: 70 + Math.random() * 50,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 80,
              },
              y: {
                duration: 35 + Math.random() * 15,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 15,
              },
              rotate: {
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {/* Debris glow */}
            <div className="absolute inset-0 bg-orange-400/30 blur-sm rounded"></div>
          </motion.div>
        );
      })}
    </>
  );

  // Distant galaxies - 3 spiral galaxies
  const DistantGalaxies = () => (
    <>
      {Array.from({ length: 3 }).map((_, index) => (
        <motion.div
          key={`galaxy-${index}`}
          className="absolute pointer-events-none opacity-10"
          style={{
            left: `${20 + index * 30}%`,
            top: `${10 + index * 25}%`,
            width: 80 + index * 20,
            height: 40 + index * 10,
          }}
          animate={{
            rotate: [0, 360],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            rotate: {
              duration: 300 + index * 100,
              repeat: Infinity,
              ease: 'linear',
            },
            opacity: {
              duration: 20 + index * 10,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          {/* Galaxy spiral arms */}
          <div className="relative w-full h-full">
            {/* Core */}
            <div className="absolute left-1/2 top-1/2 w-4 h-4 bg-gradient-radial from-yellow-200 to-orange-300 rounded-full transform -translate-x-1/2 -translate-y-1/2 blur-sm"></div>
            
            {/* Spiral arms */}
            <div className="absolute inset-0 bg-gradient-conic from-purple-600/30 via-blue-400/20 to-purple-600/30 rounded-full blur-lg"></div>
            <div className="absolute inset-2 bg-gradient-conic from-blue-400/20 via-purple-600/30 to-blue-400/20 rounded-full blur-md"></div>
          </div>
        </motion.div>
      ))}
    </>
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Background stars - 200 */}
      <BackgroundStars />

      {/* Distant galaxies - 3 */}
      <DistantGalaxies />

      {/* Comets - 2 */}
      <Comets />

      {/* Asteroids - 12 */}
      <Asteroids />

      {/* Space debris - 6 */}
      <SpaceDebris />

      {/* Planets moving across screen - 4x size, 100% opacity, 7 seconds apart */}
      {planets.map((planet) => (
        <PlanetComponent key={planet.id} planet={planet} />
      ))}

      {/* Subtle nebula effects */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/10 via-transparent to-blue-900/10 opacity-20" />
      <div className="absolute inset-0 bg-gradient-radial from-indigo-900/8 via-transparent to-pink-900/8 opacity-15" />
    </div>
  );
}