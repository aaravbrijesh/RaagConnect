import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Music2, Search } from 'lucide-react';
import Nav from '@/components/Nav';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/integrations/supabase/client';
import { recordPath } from '@/lib/slug';

interface Artist {
  id: string;
  name: string;
  genre: string;
  image_url: string | null;
  slug?: string | null;
}

export default function Artists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    supabase.from('artists').select('id, name, genre, image_url, slug').order('name').then(({ data, error }) => {
      if (!active) return;
      if (error) console.error('Failed to load artists', error);
      setArtists(error ? [] : data || []);
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return artists.filter((artist) => !query || `${artist.name} ${artist.genre}`.toLowerCase().includes(query));
  }, [artists, search]);

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-bold">Artists</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Explore Hindustani and Carnatic performers and visit their profiles to learn about their music and events.</p>
        <div className="relative mt-7 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Search artists" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or specialization" className="h-11 pl-10" />
        </div>

        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading artists">
            {Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-64" />)}
          </div>
        ) : filtered.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((artist) => (
              <Link key={artist.id} to={`/artists/${recordPath(artist)}`} className="group">
                <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-md">
                  {artist.image_url ? (
                    <img src={artist.image_url} alt={artist.name} className="h-48 w-full object-cover object-top" />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-secondary" aria-hidden="true">
                      <span className="text-6xl font-semibold text-primary">{artist.name.charAt(0).toUpperCase()}</span>
                    </div>
                  )}
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-xl"><Music2 className="h-5 w-5 text-primary" />{artist.name}</CardTitle>
                  </CardHeader>
                  <CardContent><Badge variant="secondary">{artist.genre}</Badge></CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed py-16 text-center">
            <Music2 className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
            <p className="text-muted-foreground">{search ? `No artists match “${search}”.` : 'Artist profiles are coming soon.'}</p>
          </div>
        )}
      </main>
    </div>
  );
}
