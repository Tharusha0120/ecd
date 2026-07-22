interface GradientPanelProps {
  seed: string;
  className?: string;
  tone?: "charcoal" | "green" | "paper";
}

function seedFromString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

const PALETTES: Record<string, [string, string, string]> = {
  charcoal: ["#232325", "#3E3E40", "#5C6B33"],
  green: ["#5C7420", "#7A9724", "#3E3E40"],
  paper: ["#EDEAE0", "#DCE3C4", "#C7D19F"],
};

/**
 * Deterministic elegant gradient block used as an imagery placeholder.
 * Same seed always renders the same gradient, so it stays stable across
 * re-renders / builds. Swap for real photography via next/image when ready
 * (see README).
 */
export default function GradientPanel({ seed, className = "", tone = "charcoal" }: GradientPanelProps) {
  const n = seedFromString(seed);
  const angle = 100 + (n % 90);
  const [c1, c2, c3] = PALETTES[tone];
  const posX = 20 + (n % 60);
  const posY = 20 + ((n >> 3) % 60);

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        backgroundImage: `linear-gradient(${angle}deg, ${c1} 0%, ${c2} 55%, ${c3} 100%), radial-gradient(circle at ${posX}% ${posY}%, rgba(255,255,255,0.08), transparent 60%)`,
        backgroundBlendMode: "overlay, normal",
      }}
    />
  );
}
