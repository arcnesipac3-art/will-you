import { Heart, Sparkle, Star } from 'lucide-react';
export default function FloatingHearts({ count = 14 }: { count?: number }) {
  return (
    <div className="floaters" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const Icon = [Heart, Heart, Sparkle, Star][i % 4];
        return <Icon key={i} size={10 + (i % 3) * 4} fill="currentColor"
          style={{ left: `${(i * 41 + 4) % 96}%`, top: `${(i * 29 + 7) % 92}%`, animationDelay: `${-i * 0.8}s` }} />;
      })}
    </div>
  );
}
