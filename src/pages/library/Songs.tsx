import { Link, useSearchParams } from 'react-router-dom';
import LearningLayout, { QueryState } from '@/components/learning/LearningLayout';
import { Input } from '@/components/ui/input';
import { useSongs } from '@/hooks/useLearningData';
import { getRaag } from '@/lib/music/raags';
import { verificationLabel } from '@/lib/practice/progress';

export default function Songs() {
  const [params, setParams] = useSearchParams();
  const term = params.get('q') ?? '';
  const language = params.get('language') ?? '';
  const query = useSongs();
  const languages = [...new Set((query.data || []).map((song) => song.language))].sort();
  const filtered = query.data?.filter((song) =>
    (!language || song.language === language) &&
    `${song.title} ${song.film ?? ''} ${song.singer ?? ''} ${song.raag} ${getRaag(song.raag)?.name ?? ''} ${song.language}`
      .toLowerCase()
      .includes(term.toLowerCase())
  );

  return (
    <LearningLayout title="Song Library" description="Start with a song you love. Explore the raag behind it.">
      <div className="flex flex-wrap gap-3">
        <Input
          className="min-w-52 flex-1"
          aria-label="Search songs"
          value={term}
          placeholder="Song, film, singer, or raag"
          onChange={(event) => setParams((previous) => {
            previous.set('q', event.target.value);
            return previous;
          })}
        />
        <select
          className="h-10 rounded-md border bg-background px-3"
          aria-label="Language"
          value={language}
          onChange={(event) => setParams((previous) => {
            previous.set('language', event.target.value);
            return previous;
          })}
        >
          <option value="">All languages</option>
          {languages.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <QueryState loading={query.isLoading} error={query.error} />
      <p className="rounded-lg bg-secondary/40 p-4 text-sm text-muted-foreground">
        These raag mappings are learning guides. Film songs can borrow notes or change raags between sections. Only entries marked Verified or Likely have been reviewed; other entries are awaiting expert review.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered?.map((song) => (
          <Link key={song.id} to={`/songs/${song.id}`} className="rounded-xl border bg-card p-5 hover:border-primary">
            <h2 className="text-lg font-semibold">{song.title}</h2>
            <p className="text-sm text-muted-foreground">{song.film} · {song.singer} · {song.language}</p>
            <p className="mt-2 text-primary">{getRaag(song.raag)?.name ?? song.raag}</p>
            {(song.verification === 'verified' || song.verification === 'likely') && (
              <p className="text-xs text-muted-foreground">{verificationLabel(song.verification)}</p>
            )}
          </Link>
        ))}
      </div>
      {filtered?.length === 0 && (
        <p>We don't know this song yet. Ask our experts. <Link className="underline" to={`/find-raag?q=${encodeURIComponent(term)}`}>Request this song</Link></p>
      )}
    </LearningLayout>
  );
}
