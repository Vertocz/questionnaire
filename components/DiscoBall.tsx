export default function DiscoBall({ size = 200 }: { size?: number }) {
  const dots = Array.from({ length: 18 }).map((_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const radius = size * 0.5;
    const cx = size / 2 + Math.cos(angle) * radius * 0.9;
    const cy = size / 2 + Math.sin(angle) * radius * 0.9;
    return { cx, cy, delay: (i % 6) * 0.35 };
  });

  return (
    <div
      className="relative mx-auto animate-float"
      style={{ width: size, height: size }}
      role="img"
      aria-label="Boule à facettes disco"
    >
      <div
        className="absolute inset-0 rounded-full animate-spinslow"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(43,46,31,0.35) 0px, rgba(43,46,31,0.35) 1px, transparent 1px, transparent 11px), repeating-linear-gradient(-45deg, rgba(43,46,31,0.35) 0px, rgba(43,46,31,0.35) 1px, transparent 1px, transparent 11px), conic-gradient(from 0deg, #6B7A3A 0deg, #E8641A 40deg, #F5EDE0 80deg, #6B7A3A 120deg, #4A5726 160deg, #E8641A 200deg, #F5EDE0 240deg, #6B7A3A 280deg, #E8641A 320deg, #6B7A3A 360deg)",
          boxShadow: "inset 0 0 30px rgba(43,46,31,0.6), 0 10px 30px rgba(43,46,31,0.35)",
        }}
      />
      <div
        className="absolute rounded-full bg-gold/70 blur-sm"
        style={{ width: size * 0.18, height: size * 0.1, top: size * 0.12, left: size * 0.22 }}
      />
      {dots.map((d, i) => (
        <div
          key={i}
          className="sparkle-dot animate-sparkle"
          style={{
            width: 4,
            height: 4,
            top: d.cy,
            left: d.cx,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
