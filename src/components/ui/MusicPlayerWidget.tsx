'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_MUSIC_TRACKS,
  fetchMusicPlaylistFromSupabase,
  getLocalMusicPlaylist,
  MusicTrack,
  saveLocalMusicPlaylist,
} from '@/lib/music-store';
import { useAppStore } from '@/lib/store';
import { ChevronUp, ExternalLink, Music, Pause, Play, SkipForward, X } from 'lucide-react';

export default function MusicPlayerWidget() {
  const { viewMode } = useAppStore();
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_MUSIC_TRACKS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [origin, setOrigin] = useState('');

  const sendYtCommand = (func: 'playVideo' | 'pauseVideo') => {
    try {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
      win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
    } catch {
      // ignore cross-origin postMessage errors
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
    setTracks(getLocalMusicPlaylist());
    fetchMusicPlaylistFromSupabase().then((remote) => {
      if (remote && remote.length > 0) {
        setTracks(remote);
        saveLocalMusicPlaylist(remote);
      }
    });

    const onUpdate = () => {
      setTracks(getLocalMusicPlaylist());
      setCurrentIdx(0);
    };
    const onAutoStart = () => {
      setIsPlaying(true);
      sendYtCommand('playVideo');
      setTimeout(() => sendYtCommand('playVideo'), 250);
      setTimeout(() => sendYtCommand('playVideo'), 800);
    };
    window.addEventListener('aiyselle-music-updated', onUpdate);
    window.addEventListener('aiyselle-start-music', onAutoStart);
    return () => {
      window.removeEventListener('aiyselle-music-updated', onUpdate);
      window.removeEventListener('aiyselle-start-music', onAutoStart);
    };
  }, []);

  if (tracks.length === 0) return null;

  const safeIdx = currentIdx % tracks.length;
  const current = tracks[safeIdx] || tracks[0];

  const handleTogglePlay = () => {
    if (isPlaying) {
      sendYtCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      sendYtCommand('playVideo');
      setTimeout(() => sendYtCommand('playVideo'), 200);
    }
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => sendYtCommand('playVideo'), 350);
  };

  return (
    <div className={`fixed bottom-20 left-3 sm:bottom-6 sm:left-6 z-30 flex flex-col items-start gap-2 ${viewMode === 'admin' ? 'pointer-events-none opacity-0' : ''}`}>
      {/* Preloaded audio-only YouTube Player (200x200 + origin agar diizinkan YouTube API) */}
      {current?.videoId && (
        <div className="fixed bottom-0 left-0 w-[200px] h-[200px] opacity-[0.001] pointer-events-none -z-50 overflow-hidden">
          <iframe
            ref={iframeRef}
            key={current.videoId}
            width="200"
            height="200"
            src={`https://www.youtube.com/embed/${current.videoId}?autoplay=0&playsinline=1&enablejsapi=1&rel=0&loop=1&playlist=${current.videoId}${origin ? `&origin=${encodeURIComponent(origin)}` : ''}`}
            title={current.title}
            allow="autoplay; encrypted-media"
            onLoad={() => {
              if (isPlaying) {
                sendYtCommand('playVideo');
                setTimeout(() => sendYtCommand('playVideo'), 300);
              }
            }}
          />
        </div>
      )}

      {/* Mini Playlist Popover (Daftar Lagu Saja, Tanpa Video) */}
      {playlistOpen && (
      <div className="w-64 sm:w-72 p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-[#1E293B] shadow-[4px_4px_0px_#FF6B95] space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-150">
        <div className="flex items-center justify-between pb-1.5 border-b border-pink-100 dark:border-slate-700">
          <span className="font-fun font-bold text-xs text-[#0F172A] dark:text-white flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-[#FF6B95]" />
            <span>Aiyselle Radio ♡ ({tracks.length})</span>
          </span>
          <div className="flex items-center gap-2">
            <a
              href={current.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-[#5CA984] hover:underline inline-flex items-center gap-0.5"
              title="Buka di YouTube"
            >
              <span>YT</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <button
              type="button"
              onClick={() => setPlaylistOpen(false)}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Tutup playlist"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1">
          {tracks.map((t, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setIsPlaying(true);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-xl text-[11px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-pink-50 dark:bg-pink-950/40 text-[#FF6B95] font-black border border-pink-300'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate">{t.title}</div>
                  <div className="text-[9.5px] text-slate-400 truncate">{t.artist}</div>
                </div>
                {active && isPlaying && (
                  <span className="text-[10px] shrink-0 animate-pulse">♪</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* Floating Compact Pill */}
      <div className="flex items-center gap-1.5 p-1.5 pr-2.5 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-[#1E293B] shadow-[3px_3px_0px_#FF6B95]">
        <button
          type="button"
          onClick={handleTogglePlay}
          title={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
          className="w-8 h-8 rounded-full bg-[#FF6B95] hover:bg-[#ff5583] text-white border border-[#1E293B] flex items-center justify-center cursor-pointer shrink-0 transition-transform active:scale-95"
          aria-label={isPlaying ? 'Pause Musik' : 'Play Musik'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => setPlaylistOpen((o) => !o)}
          className="max-w-[96px] sm:max-w-[130px] text-left cursor-pointer px-1"
          title="Pilih Lagu"
        >
          <span className="block text-[10.5px] font-black text-[#0F172A] dark:text-white truncate">
            {current.title}
          </span>
          <span className="block text-[9px] font-bold text-[#5CA984] truncate">
            {isPlaying ? '♪ Playing' : 'Tap untuk putar ♡'}
          </span>
        </button>

        {tracks.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            title="Lagu Berikutnya"
            className="w-6 h-6 rounded-full bg-pink-50 hover:bg-pink-100 text-[#FF6B95] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Lagu Berikutnya"
          >
            <SkipForward className="w-3 h-3" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setPlaylistOpen((o) => !o)}
          title="Daftar Lagu"
          className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer shrink-0"
          aria-label="Daftar Lagu"
        >
          <ChevronUp className={`w-3 h-3 transition-transform ${playlistOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}
