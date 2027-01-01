'use client';

import React, { useEffect, useState } from 'react';
import {
  DEFAULT_MUSIC_TRACKS,
  extractYoutubeVideoId,
  fetchMusicPlaylistFromSupabase,
  getLocalMusicPlaylist,
  MusicTrack,
  saveLocalMusicPlaylist,
  syncMusicPlaylistToSupabase,
} from '@/lib/music-store';
import { MusicCuteIcon } from '@/components/ui/CustomIcons';
import { ExternalLink, Loader2, Pause, Play, Plus, Sparkles, Trash2 } from 'lucide-react';

function parseArtistAndTitle(rawTitle: string, channelName?: string): { title: string; artist: string } {
  const cleaned = rawTitle
    .replace(/\s*\((official\s*(music\s*)?video|lyric\s*video|lyrics|audio|mv|m\/v|hd|4k)\)/gi, '')
    .replace(/\s*\[(official\s*(music\s*)?video|lyric\s*video|lyrics|audio|mv|m\/v)\]/gi, '')
    .trim();

  const dashMatch = cleaned.match(/^(.+?)\s*[-–—]\s*(.+)$/);
  if (dashMatch) {
    return {
      artist: dashMatch[1].trim(),
      title: dashMatch[2].trim(),
    };
  }
  return {
    title: cleaned || rawTitle,
    artist: (channelName || 'Aiyselle Radio').replace(/\s*-\s*Topic$/i, '').trim(),
  };
}

export default function MusicTab() {
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_MUSIC_TRACKS);
  const [ytUrl, setYtUrl] = useState('');
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [autoFilledId, setAutoFilledId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [previewId, setPreviewId] = useState<string | null>(null);

  useEffect(() => {
    setTracks(getLocalMusicPlaylist());
    fetchMusicPlaylistFromSupabase().then((remote) => {
      if (remote && remote.length > 0) {
        setTracks(remote);
        saveLocalMusicPlaylist(remote);
      }
    });
  }, []);

  const parsedId = extractYoutubeVideoId(ytUrl);

  // Auto-fetch judul lagu & artis dari YouTube oEmbed saat link valid ditempel
  useEffect(() => {
    if (!parsedId || autoFilledId === parsedId) return;
    let active = true;
    setFetchingMeta(true);
    const canonicalUrl = `https://www.youtube.com/watch?v=${parsedId}`;
    fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.title) return;
        const parsed = parseArtistAndTitle(data.title, data.author_name);
        setTitle(parsed.title);
        setArtist(parsed.artist);
        setAutoFilledId(parsedId);
      })
      .catch(() => {
        // Fallback manual jika oEmbed gagal
      })
      .finally(() => {
        if (active) setFetchingMeta(false);
      });

    return () => {
      active = false;
    };
  }, [parsedId, autoFilledId]);

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!parsedId) {
      setErrorMsg('Link YouTube tidak valid. Contoh: https://youtu.be/... atau https://youtube.com/watch?v=...');
      return;
    }

    const newTrack: MusicTrack = {
      id: `bgm-${Date.now()}`,
      title: title.trim() || 'Lagu Toko Aiyselle',
      artist: artist.trim() || 'Aiyselle Radio',
      youtubeUrl: ytUrl.trim(),
      videoId: parsedId,
      addedAt: new Date().toISOString(),
    };

    const next = [newTrack, ...tracks];
    setTracks(next);
    saveLocalMusicPlaylist(next);
    await syncMusicPlaylistToSupabase(next);

    setYtUrl('');
    setTitle('');
    setArtist('');
    setAutoFilledId(null);
    setSuccessMsg('Musik berhasil ditambahkan & langsung aktif di toko!');
  };

  const handleDeleteTrack = async (id: string) => {
    const next = tracks.filter((t) => t.id !== id);
    setTracks(next);
    saveLocalMusicPlaylist(next);
    await syncMusicPlaylistToSupabase(next);
  };

  return (
    <div className="space-y-4">
      {/* Form Tambah Musik Otomatis */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_24px_rgba(255,107,149,0.08)] space-y-3.5">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-2xl bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
            <MusicCuteIcon className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-fun font-bold text-sm sm:text-base text-[#0F172A] dark:text-white">
              Musik Toko Otomatis (YouTube)
            </h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Tempel link YouTube — judul &amp; artis otomatis terisi!
            </p>
          </div>
        </div>

        <form onSubmit={handleAddTrack} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Link YouTube *
              </label>
              <input
                type="text"
                value={ytUrl}
                onChange={(e) => setYtUrl(e.target.value)}
                placeholder="https://youtu.be/..."
                className="w-full px-3 py-2 rounded-2xl border border-pink-200 focus:border-[#FF6B95] bg-pink-50/30 text-xs font-semibold outline-none"
                required
              />
            </div>

            <div>
              <label className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
                <span>Judul Lagu *</span>
                {fetchingMeta && (
                  <span className="text-[10px] text-[#FF6B95] inline-flex items-center gap-1">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Auto...
                  </span>
                )}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Otomatis terisi dari link"
                className="w-full px-3 py-2 rounded-2xl border border-pink-200 focus:border-[#FF6B95] bg-white text-xs font-semibold outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Artis / Penyanyi
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="Otomatis terisi dari link"
                className="w-full px-3 py-2 rounded-2xl border border-pink-200 focus:border-[#FF6B95] bg-white text-xs font-semibold outline-none"
              />
            </div>
          </div>

          {parsedId && (
            <div className="p-2.5 rounded-2xl bg-gradient-to-r from-pink-50/80 to-emerald-50/80 border border-pink-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={`https://img.youtube.com/vi/${parsedId}/hqdefault.jpg`}
                  alt="YouTube preview"
                  className="w-14 h-10 rounded-xl object-cover border border-pink-200 shrink-0"
                />
                <div className="min-w-0 text-xs">
                  <span className="font-bold text-[#0F172A] truncate block">
                    {title || 'Video Terdeteksi'}
                  </span>
                  <span className="text-[10.5px] text-[#5CA984] font-semibold truncate block">
                    {artist || 'Aiyselle Radio'} • ID: {parsedId}
                  </span>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-[#FF6B95] shrink-0" />
            </div>
          )}

          {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}
          {successMsg && <p className="text-xs font-bold text-emerald-600">{successMsg}</p>}

          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF7AA2] to-[#FF6B95] hover:from-[#FF6B95] hover:to-[#E11D48] text-white font-fun font-bold text-xs shadow-[0_4px_14px_rgba(255,107,149,0.28)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah ke Playlist</span>
          </button>
        </form>
      </div>

      {/* Daftar Playlist Aktif */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-700 shadow-[0_8px_24px_rgba(116,180,131,0.08)] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-fun font-bold text-sm text-[#0F172A] dark:text-white flex items-center gap-2">
            <MusicCuteIcon className="w-4 h-4" />
            <span>Playlist Toko ({tracks.length})</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {tracks.map((t) => {
            const isPreviewing = previewId === t.videoId;
            return (
              <div
                key={t.id}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-2.5 ${
                  isPreviewing
                    ? 'bg-pink-50/70 border-[#FF6B95]'
                    : 'bg-pink-50/30 border-pink-100 hover:border-pink-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-pink-200 shrink-0">
                    <img
                      src={`https://img.youtube.com/vi/${t.videoId}/hqdefault.jpg`}
                      alt={t.title}
                      className={`w-full h-full object-cover ${isPreviewing ? 'animate-spin' : ''}`}
                      style={isPreviewing ? { animationDuration: '6s' } : undefined}
                    />
                    <span className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-white border border-pink-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-fun font-bold text-xs text-[#0F172A] truncate">
                      {t.title}
                    </div>
                    <div className="text-[10.5px] font-semibold text-slate-500 truncate">
                      {t.artist}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewId((prev) => (prev === t.videoId ? null : t.videoId))}
                    title={isPreviewing ? 'Tutup Preview' : 'Putar Lagu'}
                    className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                      isPreviewing
                        ? 'bg-[#FF6B95] text-white'
                        : 'bg-emerald-100 hover:bg-emerald-200 text-[#2D6A4F]'
                    }`}
                  >
                    {isPreviewing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                  <a
                    href={t.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Buka di YouTube"
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 flex items-center justify-center"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDeleteTrack(t.id)}
                    title="Hapus Lagu"
                    className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {previewId && (
          <div className="pt-2">
            <div className="aspect-video max-w-sm rounded-2xl overflow-hidden border border-pink-200 shadow-sm">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${previewId}?autoplay=1`}
                title="Preview Musik"
                allow="autoplay; encrypted-media"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
