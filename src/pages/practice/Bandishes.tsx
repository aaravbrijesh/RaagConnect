import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Nav from '@/components/Nav';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRoles } from '@/hooks/useUserRoles';
import { raagsForSystem, getRaag, raagDisplayName } from '@/lib/music/raags';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { TAALS, getTaal, LAYA_LABEL } from '@/lib/music/taals';
import { toast } from 'sonner';
import { ArrowLeft, Plus } from 'lucide-react';

const empty = { title: '', raag: 'yaman', taal: 'teentaal', laya: 'drut', khayal_type: 'chota', tempo_bpm: 160, mukhda_beat: 9, sthayi_devanagari: '', sthayi_translit: '', antara_devanagari: '', antara_translit: '', notes: '' };

export default function Bandishes() {
  const [s] = usePracticeSettings();
  const raags = raagsForSystem(s.system);
  const [params, setParams] = useSearchParams();
  const raagFilter = params.get('raag') ?? 'all';
  const { user } = useAuth();
  const { isTeacher, isAdmin } = useUserRoles(user?.id);
  const canAdd = isTeacher || isAdmin;
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const { data, isLoading, error } = useQuery({
    queryKey: ['bandishes', raagFilter],
    queryFn: async () => {
      let q = supabase.from('bandishes').select('*').order('title');
      if (raagFilter !== 'all') q = q.eq('raag', raagFilter);
      const { data, error } = await q; if (error) throw error; return data;
    },
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = editId ? await supabase.from('bandishes').update(form).eq('id',editId) : await supabase.from('bandishes').insert({ ...form, created_by: user!.id, is_sample: false });
      if (error) throw error;
    },
    onSuccess: () => { toast.success(editId ? 'Bandish updated' : 'Bandish added'); setEditId(null); setForm(empty); setOpen(false); qc.invalidateQueries({ queryKey: ['bandishes'] }); qc.invalidateQueries({ queryKey: ['bandish'] }); },
    onError: () => toast.error('Could not add the bandish.'),
  });
  const f = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: k === 'tempo_bpm' || k === 'mukhda_beat' ? Number(e.target.value) : e.target.value });

  return (
    <div className="min-h-screen bg-background">
      <Seo title="Bandish Library — Raag Connect" description="Chota and bada khayal bandishes with lyrics, taal and theka. Practise with real tabla." path="/bandishes" />
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-6 space-y-5">
        <Link to="/practice" className="inline-flex items-center gap-1 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Practice</Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-3xl font-bold">Bandish Library</h1><p className="text-muted-foreground">Pick a bandish to practise with tanpura and tabla.</p></div>
          <Select value={raagFilter} onValueChange={(v) => setParams((p) => { if (v === 'all') p.delete('raag'); else p.set('raag', v); return p; })}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All raags</SelectItem>{raags.map((r) => <SelectItem key={r.slug} value={r.slug}>{raagDisplayName(r, s.system)}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        {isLoading && <p className="text-muted-foreground">Loading…</p>}
        {error && <p className="text-destructive">Couldn't load bandishes.</p>}
        <div className="space-y-3">
          {data?.filter(b => raags.some(r => r.slug === getRaag(b.raag)?.slug)).map((b) => (
            <div key={b.id} className="rounded-2xl border bg-card p-5"><Link to={`/practice/bandish/${b.id}`} className="block hover:text-primary">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">{b.title}</h2>
                <Badge variant="outline">{b.khayal_type === 'bada' ? 'Bada khayal' : 'Chota khayal'}</Badge>
                {b.is_sample && <Badge variant="secondary">Sample — needs expert verification</Badge>}
              </div>
              <p className="text-sm text-muted-foreground">{getRaag(b.raag)?.name ?? b.raag} · {getTaal(b.taal).name} ({getTaal(b.taal).beats}) · {LAYA_LABEL[b.laya] ?? b.laya}</p>
              {b.sthayi_devanagari && <p className="mt-2 text-base">{b.sthayi_devanagari}</p>}
            </Link>{(isAdmin || b.created_by === user?.id) && <Button variant="outline" className="mt-3" onClick={() => { setEditId(b.id); setForm({ title:b.title,raag:b.raag,taal:b.taal,laya:b.laya,khayal_type:b.khayal_type,tempo_bpm:b.tempo_bpm,mukhda_beat:b.mukhda_beat,sthayi_devanagari:b.sthayi_devanagari??'',sthayi_translit:b.sthayi_translit??'',antara_devanagari:b.antara_devanagari??'',antara_translit:b.antara_translit??'',notes:b.notes??'' }); setOpen(true); }}>Edit bandish</Button>}</div>
          ))}
          {data && !data.some(b => raags.some(r => r.slug === getRaag(b.raag)?.slug)) && <p className="text-muted-foreground">No bandishes for this raag yet.</p>}
        </div>

        {canAdd && (
          <section className="rounded-2xl border bg-card p-5 space-y-4">
            {!open ? <Button onClick={() => setOpen(true)} className="gap-2"><Plus className="h-4 w-4" /> Add a bandish</Button> : (
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); add.mutate(); }}>
                <h2 className="text-lg font-semibold">{editId ? "Edit bandish" : "Add a bandish"}</h2>
                <div className="space-y-1"><Label htmlFor="bt">Title</Label><Input id="bt" required value={form.title} onChange={f('title')} /></div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="space-y-1"><Label>Raag</Label><Select value={form.raag} onValueChange={(v) => setForm({ ...form, raag: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{raags.map((r) => <SelectItem key={r.slug} value={r.slug}>{raagDisplayName(r, s.system)}</SelectItem>)}</SelectContent></Select></div>
                  <div className="space-y-1"><Label>Taal</Label><Select value={form.taal} onValueChange={(v) => setForm({ ...form, taal: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{TAALS.map((t) => <SelectItem key={t.id} value={t.id}>{t.name} ({t.beats})</SelectItem>)}</SelectContent></Select></div>
                  <div className="space-y-1"><Label>Laya</Label><Select value={form.laya} onValueChange={(v) => setForm({ ...form, laya: v, khayal_type: v === 'vilambit' ? 'bada' : 'chota' })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{Object.entries(LAYA_LABEL).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent></Select></div>
                  <div className="space-y-1"><Label htmlFor="bpm">Tempo (bpm)</Label><Input id="bpm" type="number" min={20} max={400} value={form.tempo_bpm} onChange={f('tempo_bpm')} /></div>
                </div>
                <div className="space-y-1"><Label htmlFor="mb">Mukhda starts on beat</Label><Input id="mb" type="number" min={1} max={16} value={form.mukhda_beat} onChange={f('mukhda_beat')} className="w-28" /></div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1"><Label htmlFor="sd">Sthayi (Devanagari)</Label><Textarea id="sd" value={form.sthayi_devanagari} onChange={f('sthayi_devanagari')} /></div>
                  <div className="space-y-1"><Label htmlFor="st">Sthayi (transliteration)</Label><Textarea id="st" value={form.sthayi_translit} onChange={f('sthayi_translit')} /></div>
                  <div className="space-y-1"><Label htmlFor="ad">Antara (Devanagari)</Label><Textarea id="ad" value={form.antara_devanagari} onChange={f('antara_devanagari')} /></div>
                  <div className="space-y-1"><Label htmlFor="at">Antara (transliteration)</Label><Textarea id="at" value={form.antara_translit} onChange={f('antara_translit')} /></div>
                </div>
                <div className="space-y-1"><Label htmlFor="bn">Notes for students</Label><Textarea id="bn" value={form.notes} onChange={f('notes')} /></div>
                <div className="flex gap-2"><Button type="submit" disabled={add.isPending}>Save bandish</Button><Button type="button" variant="ghost" onClick={() => {setOpen(false);setEditId(null);setForm(empty);}}>Cancel</Button></div>
              </form>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
