import React from 'react';

const PARTICLES = Array.from({ length: 24 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 17) % 100}%`,
  delay: `${(index % 8) * -0.85}s`,
  size: `${3 + (index % 5) * 2}px`,
  duration: `${5.5 + (index % 6) * 1.2}s`,
  drift: `${12 + (index % 4) * 7}px`,
}));

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || min));

export default function MotionLayer({
  settings,
  colors = ['#FAFAEF', '#FFE700'],
  gradientCSS,
}) {
  if (!settings || settings.style === 'still') return null;

  const speed = clamp(settings.speed, 0.5, 2);
  const intensity = clamp(settings.intensity, 10, 100) / 100;
  const direction = settings.direction || 'diagonal';
  const angle = direction === 'vertical' ? '180deg' : direction === 'horizontal' ? '90deg' : '135deg';
  const endX = direction === 'vertical' ? '50%' : '100%';
  const endY = direction === 'horizontal' ? '50%' : '100%';
  const baseGradient = gradientCSS || `linear-gradient(${angle}, ${colors.join(', ')})`;

  const style = {
    '--motion-duration': `${Math.max(3.2, 10 / speed)}s`,
    '--motion-fast-duration': `${Math.max(2.4, 5.5 / speed)}s`,
    '--motion-intensity': intensity,
    '--motion-alpha': 0.48 + intensity * 0.48,
    '--motion-a': colors[0],
    '--motion-b': colors[colors.length - 1],
    '--motion-stops': colors.join(', '),
    '--motion-base': baseGradient,
    '--motion-colour-stops': colors.join(', '),
    '--motion-angle': angle,
    '--motion-end-x': endX,
    '--motion-end-y': endY,
    '--motion-play-state': settings.playing ? 'running' : 'paused',
  };

  return (
    <div
      className={`motion-layer motion-${settings.style}`}
      style={style}
      aria-hidden="true"
    >
      <div className="motion-gradient-surface" />
      <div className="motion-effect-surface" />
      {settings.style === 'dispersed' && PARTICLES.map((particle, index) => (
        <span
          key={index}
          className="motion-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: `${Math.max(2.2, parseFloat(particle.duration) / speed)}s`,
            '--particle-drift': particle.drift,
          }}
        />
      ))}
    </div>
  );
}
