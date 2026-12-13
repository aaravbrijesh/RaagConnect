import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Circles from '@/pages/learning/Circles';

const state = vi.hoisted(() => ({
  user: { id: 'learner-a' },
  preference: vi.fn(),
  reflections: vi.fn(),
  updatePreference: vi.fn(),
}));
vi.mock('@/hooks/usePracticeSettings', () => ({ usePracticeSettings: () => [{ system: 'hindustani', raag: 'yaman' }, vi.fn()] }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: state.user }) }));
vi.mock('@/components/learning/LearningLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  QueryState: () => null,
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: (table: string) => {
    if (table === 'community_preferences') return {
      select: () => ({ eq: () => ({ maybeSingle: state.preference }) }),
      upsert: state.updatePreference,
    };
    if (table === 'circle_posts') return {
      select: () => ({ eq: () => ({ order: state.reflections }) }),
    };
    return { select: () => ({ eq: async () => ({ data: [], error: null }) }) };
  },
} }));

function mount() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const tree = () => <QueryClientProvider client={client}><MemoryRouter><Circles /></MemoryRouter></QueryClientProvider>;
  const view = render(tree());
  return { client, rerender: () => view.rerender(tree()) };
}
beforeEach(() => {
  vi.resetAllMocks();
  state.user = { id: 'learner-a' };
  state.preference.mockResolvedValue({ data: { over_13: true }, error: null });
  state.reflections.mockResolvedValue({ data: [{ id: 'post', user_id: 'other-learner', body: 'Private circle fixture', created_at: '2026-12-12', is_challenge_entry: false }], error: null });
  state.updatePreference.mockResolvedValue({ error: null });
});
afterEach(cleanup);

describe('circle access cache', () => {
  it('does not fetch reflections until the account preference has loaded', async () => {
    let resolve!: (value: unknown) => void;
    state.preference.mockReturnValue(new Promise(r => { resolve = r; }));
    mount();
    await waitFor(() => expect(state.preference).toHaveBeenCalledOnce());
    expect(state.reflections).not.toHaveBeenCalled();
    await act(async () => resolve({ data: { over_13: true }, error: null }));
    await screen.findByText('Private circle fixture');
  });

  it('does not reuse another account’s reflection cache', async () => {
    const view = mount();
    await screen.findByText('Private circle fixture');
    state.user = { id: 'learner-b' };
    state.preference.mockReturnValue(new Promise(() => {}));
    view.rerender();
    await waitFor(() => expect(screen.queryByText('Private circle fixture')).toBeNull());
  });

  it('clears other learners’ cached reflections when participation is disabled', async () => {
    mount();
    await screen.findByText('Private circle fixture');
    state.preference.mockResolvedValue({ data: { over_13: false }, error: null });
    state.reflections.mockResolvedValue({ data: [], error: null });
    screen.getByRole('button', { name: 'Turn off community participation' }).click();
    await waitFor(() => expect(state.updatePreference).toHaveBeenCalledWith({ user_id: 'learner-a', over_13: false }));
    await waitFor(() => expect(screen.queryByText('Private circle fixture')).toBeNull());
    await screen.findByRole('button', { name: 'I am 13 or older — enable participation' });
  });
});