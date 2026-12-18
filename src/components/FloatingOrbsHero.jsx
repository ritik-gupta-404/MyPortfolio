import React, { useEffect, useState } from 'react';

export default function FloatingOrbsHero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Large Primary Magenta Glass Orb */}
      <div
        className="float-anim"
        style={{
          position: 'absolute',
          right: '4%',
          top: '12%',
          width: 'clamp(130px, 16vw, 210px)',
          height: 'clamp(130px, 16vw, 210px)',
          transform: `translate3d(${offset.x * 16}px, ${offset.y * 16}px, 0)`,
          transition: 'transform 0.25s ease-out',
        }}
      >
        <div className="glass-orb orb-magenta" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Cobalt Translucent Orb */}
      <div
        className="float-anim-delayed"
        style={{
          position: 'absolute',
          right: '21%',
          bottom: '10%',
          width: 'clamp(82px, 10vw, 130px)',
          height: 'clamp(82px, 10vw, 130px)',
          transform: `translate3d(${offset.x * -22}px, ${offset.y * 14}px, 0)`,
          transition: 'transform 0.28s ease-out',
        }}
      >
        <div className="glass-orb orb-cobalt" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Soft Pearl Accent Orb */}
      <div
        className="float-anim"
        style={{
          position: 'absolute',
          right: '29%',
          top: '18%',
          width: '58px',
          height: '58px',
          transform: `translate3d(${offset.x * 10}px, ${offset.y * -14}px, 0)`,
          transition: 'transform 0.22s ease-out',
        }}
      >
        <div className="glass-orb orb-pearl" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Emerald Accent Mini Orb */}
      <div
        className="float-anim-delayed"
        style={{
          position: 'absolute',
          right: '6%',
          bottom: '16%',
          width: '48px',
          height: '48px',
          transform: `translate3d(${offset.x * -12}px, ${offset.y * -10}px, 0)`,
          transition: 'transform 0.22s ease-out',
        }}
      >
        <div className="glass-orb orb-emerald" style={{ width: '100%', height: '100%' }} />
      </div>
    </div>
  );
}
