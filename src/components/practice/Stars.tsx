import { Star } from 'lucide-react';
export default function Stars({ n }: { n: number }) {
  return <div className="flex justify-center gap-2" aria-label={`${n} of 3 stars`}>{[1, 2, 3].map((i) => <Star key={i} className={`h-12 w-12 ${i <= n ? 'fill-accent text-accent' : 'text-muted'}`} />)}</div>;
}
