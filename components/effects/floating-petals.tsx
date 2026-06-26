export function FloatingPetals() {
  const petals = Array.from({ length: 12 }, (_, index) => ({
    id: index,
    left: `${8 + index * 7.5}%`,
    delay: `${index * 0.7}s`,
    duration: `${10 + (index % 4) * 2}s`,
    size: 8 + (index % 3) * 4,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute animate-petal-fall rounded-full bg-red-300/30"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            top: "-5%",
          }}
        />
      ))}
    </div>
  );
}
