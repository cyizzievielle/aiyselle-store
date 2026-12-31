import { supabase } from './supabase';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  youtubeUrl: string;
  videoId: string;
  addedAt: string;
}

const STORAGE_KEY = 'aiyselle_music_playlist';
const SUPABASE_PLAYLIST_ID = 'SITE_MUSIC_PLAYLIST';

export const DEFAULT_MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'bgm-1',
    title: 'Cozy Pastel Lofi',
    artist: 'Aiyselle Radio',
    youtubeUrl: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
    videoId: 'jfKfPfyJRdk',
    addedAt: '2026-12-30T00:00:00.000Z',
  },
  {
    id: 'bgm-2',
    title: 'Sweet Strawberry Cafe BGM',
    artist: 'Aiyselle Radio',
    youtubeUrl: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
    videoId: '5qap5aO4i9A',
    addedAt: '2026-12-30T00:00:00.000Z',
  },
];

export function extractYoutubeVideoId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;

  try {
    const url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live');
    if (idx !== -1 && parts[idx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[idx + 1])) {
      return parts[idx + 1];
    }
  } catch {
    // ignore URL parse error
  }
  return null;
}

export function getLocalMusicPlaylist(): MusicTrack[] {
  if (typeof window === 'undefined') return DEFAULT_MUSIC_TRACKS;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_MUSIC_TRACKS;
}

export function saveLocalMusicPlaylist(tracks: MusicTrack[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks));
    window.dispatchEvent(new CustomEvent('aiyselle-music-updated'));
  } catch {
    // ignore
  }
}

export async function syncMusicPlaylistToSupabase(tracks: MusicTrack[]): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('orders').upsert(
      {
        id: SUPABASE_PLAYLIST_ID,
        customer_id: 'SITE_CONFIG',
        customer_name: 'Aiyselle Music Playlist',
        customer_wa: '-',
        product: 'SITE_MUSIC_PLAYLIST',
        duration: `${tracks.length} tracks`,
        amount: 0,
        status: 'done',
        payment_method: 'SYSTEM',
        account_rules: JSON.stringify(tracks),
        created_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function fetchMusicPlaylistFromSupabase(): Promise<MusicTrack[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('account_rules')
      .eq('id', SUPABASE_PLAYLIST_ID)
      .maybeSingle();
    if (!error && data?.account_rules) {
      const parsed = JSON.parse(data.account_rules);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as MusicTrack[];
      }
    }
  } catch {
    // ignore
  }
  return null;
}
