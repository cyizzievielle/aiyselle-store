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
import { ExternalLink, Music, Play, Plus, Trash2 } from 'lucide-react';

export default function MusicTab() {
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_MUSIC_TRACKS);
  const [ytUrl, setYtUrl] = useState('');
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('Aiyselle Radio');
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
    setSuccessMsg('✅ Musik berhasil ditambahkan & langsung aktif di web!');
  };

  const handleDeleteTrack = async (id: string) => {
    const next = tracks.filter((t) => t.id !== id);
    setTracks(next);
    saveLocalMusicPlaylist(next);
    await syncMusicPlaylistToSupabase(next);
  };

  return (
    <div className="space-y-4">
      {/* Form Tambah Musik dari Link YouTube */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#FF6B95] space-y-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-2xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center text-[#FF6B95] shrink-0">
            <Music className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-fun font-bold text-sm sm:text-base text-[#0F172A]">
              🎧 Tambah Lagu Estetik Toko (Link YouTube)
            </h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Tempel link YouTube (youtu.be, watch?v=, atau shorts), otomatis diputar di widget musik storefront!
            </p>
          </div>
        </div>

        <form onSubmit={handleAddTrack} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="sm:col-span-1">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Link YouTube *
              </label>
              <input
                type="text"
                value={ytUrl}
                onChange={(e) => setYtUrl(e.target.value)}
                placeholder="https://youtu.be/..."
                className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-[#FF6B95] text-xs font-semibold outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Judul Lagu *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="cth: Lofi Cozy Strawberry"
                className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-[#FF6B95] text-xs font-semibold outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Artis / Vibe
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="cth: Aiyselle Radio"
                className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-[#FF6B95] text-xs font-semibold outline-none"
              />
            </div>
          </div>

          {parsedId && (
            <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <img
                src={`https://img.youtube.com/vi/${parsedId}/hqdefault.jpg`}
                alt="YouTube preview"
                className="w-16 h-11 rounded-lg object-cover border border-slate-300 shrink-0"
              />
              <div className="text-xs">
                <span className="font-black text-emerald-800 block">Video ID Terdeteksi ✓</span>
                <span className="font-mono text-[11px] text-emerald-700">{parsedId}</span>
              </div>
            </div>
          )}

          {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}
          {successMsg && <p className="text-xs font-bold text-emerald-700">{successMsg}</p>}

          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-fun font-bold text-xs border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B] inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Musik ke Toko</span>
          </button>
        </form>
      </div>

      {/* Daftar Playlist Aktif (Mobile Friendly Cards) */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-[#1E293B] shadow-[3px_3px_0px_#74B483] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-fun font-bold text-sm text-[#0F172A] flex items-center gap-2">
            <Music className="w-4 h-4 text-[#74B483]" />
            <span>Playlist Toko ({tracks.length} Lagu)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tracks.map((t) => (
            <div
              key={t.id}
              className="p-3 rounded-2xl bg-pink-50/40 border-2 border-slate-200 flex items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={`https://img.youtube.com/vi/${t.videoId}/hqdefault.jpg`}
                  alt={t.title}
                  className="w-14 h-10 rounded-xl object-cover border border-[#1E293B] shrink-0"
                />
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
                  title="Preview Lagu"
                  className="w-8 h-8 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-[#2D6A4F] border border-emerald-300 flex items-center justify-center cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                </button>
                <a
                  href={t.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka di YouTube"
                  className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleDeleteTrack(t.id)}
                  title="Hapus Lagu"
                  className="w-8 h-8 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {previewId && (
          <div className="pt-2">
            <div className="aspect-video max-w-sm rounded-2xl overflow-hidden border-2 border-[#1E293B]">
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
