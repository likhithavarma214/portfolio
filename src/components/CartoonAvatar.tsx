import { useState, useRef, MouseEvent } from 'react';

export default function CartoonAvatar() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [emojis, setEmojis] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 15, y: x * 15 });

    // Spawn emoji sparkle
    if (Math.random() > 0.6) {
      const emojiPool = ['✨', '💫', '⭐', '🌟', '💎', '🌸', '💜', '💖'];
      const newEmoji = {
        id: idRef.current++,
        emoji: emojiPool[Math.floor(Math.random() * emojiPool.length)],
        x: (e.clientX - rect.left),
        y: (e.clientY - rect.top),
      };
      setEmojis((prev) => [...prev.slice(-12), newEmoji]);
      setTimeout(() => {
        setEmojis((prev) => prev.filter((e) => e.id !== newEmoji.id));
      }, 1200);
    }
  };

  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="flex flex-col items-center">
      <div
        ref={wrapRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className="avatar-wrap relative cursor-pointer select-none"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <div className="avatar-ring" />
        <div className="avatar-ring-2" />

        {/* Orbiting dots */}
        <div className="orbit" style={{ inset: '-40px' }}>
          <div className="orbit-dot" />
        </div>
        <div className="orbit" style={{ inset: '-60px', animationDuration: '35s', animationDirection: 'reverse' }}>
          <div className="orbit-dot" style={{ background: 'linear-gradient(135deg,#6366f1,#f59e0b)' }} />
        </div>

        <div
          className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden glow-pulse"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #ec4899, #a855f7 40%, #6366f1 80%)',
            boxShadow: '0 0 80px rgba(168, 85, 247, 0.5), inset 0 0 40px rgba(0,0,0,0.3)',
          }}
        >
          <img
            src="/avatar.png"
            alt="Likhitha Varma Chinta Cartoon Avatar"
            className="w-full h-full object-cover"
            draggable={false}
          />

          {/* Sparkle emojis */}
          {emojis.map((e) => (
            <span
              key={e.id}
              className="avatar-emoji"
              style={{
                left: e.x,
                top: e.y,
                animation: 'float 1.2s ease-out forwards',
              }}
            >
              {e.emoji}
            </span>
          ))}
        </div>

        {/* Glow aura */}
        <div className="absolute -inset-8 rounded-full pointer-events-none" style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }} />
      </div>
      <p className="mt-6 text-xs uppercase tracking-[0.3em] text-purple-300/70">Hover me ✨</p>
    </div>
  );
}
