import React from 'react';

/**
 * Modern Roblox-themed animated background with futuristic 2025 aesthetics
 * Features: Grid pattern, animated rays, gradient overlays, and particle effects
 */
export default function BackgroundRays() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Dark gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(224, 49, 49, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(224, 49, 49, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite',
        }}
      />

      {/* Radial glow - top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(224, 49, 49, 0.4) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Radial glow - bottom right */}
      <div
        className="absolute bottom-0 right-0 w-[800px] h-[500px] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(34, 139, 230, 0.4) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Diagonal light rays */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 h-full w-px opacity-10"
            style={{
              left: `${20 + i * 15}%`,
              background: 'linear-gradient(180deg, transparent, rgba(224, 49, 49, 0.5), transparent)',
              transform: 'skewX(-15deg)',
              animation: `ray-slide ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 2 === 0 ? 'rgba(224, 49, 49, 0.6)' : 'rgba(34, 139, 230, 0.6)',
              boxShadow: i % 2 === 0 ? '0 0 10px rgba(224, 49, 49, 0.8)' : '0 0 10px rgba(34, 139, 230, 0.8)',
              animation: `particle-float ${10 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Scanline effect */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)',
          animation: 'scanline 8s linear infinite',
        }}
      />

      {/* Vignette effect */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(10, 12, 20, 0.8) 100%)',
        }}
      />

      {/* CSS Animations */}
      <style>{`
        @keyframes grid-move {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }

        @keyframes ray-slide {
          0%, 100% {
            opacity: 0.1;
            transform: skewX(-15deg) translateY(0);
          }
          50% {
            opacity: 0.3;
            transform: skewX(-15deg) translateY(-20px);
          }
        }

        @keyframes particle-float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-30px) translateX(10px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-60px) translateX(-10px);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-30px) translateX(5px);
            opacity: 0.6;
          }
        }

        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
}
