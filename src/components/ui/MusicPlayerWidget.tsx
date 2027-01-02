'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  DEFAULT_MUSIC_TRACKS,
  fetchMusicPlaylistFromSupabase,
  getLocalMusicPlaylist,
  MusicTrack,
  saveLocalMusicPlaylist,
} from '@/lib/music-store';
import { useAppStore } from '@/lib/store';
import { ChevronUp, ExternalLink, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { MusicCuteIcon } from '@/components/ui/CustomIcons';

export default function MusicPlayerWidget() {
  const pathname = usePathname();
  const { viewMode } = useAppStore();
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_MUSIC_TRACKS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const userPausedRef = useRef(false);

  const [origin, setOrigin] = useState('');

  const hasMobileBottomNav =
    !pathname?.startsWith('/order-website') &&
    pathname !== '/cyiz' &&
    pathname !== '/testimoni' &&
    pathname !== '/website';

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

  const subscribeYtEvents = () => {
    try {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
      win.postMessage(
        JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }),
        '*'
      );
      win.postMessage(
        JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onError'] }),
        '*'
      );
    } catch {
      // ignore
    }
  };

  // Listen to YouTube postMessage events for auto-next on ended & auto-skip on error
  useEffect(() => {
    const onYtMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== 'string' ||
        (!event.origin.includes('youtube.com') && !event.origin.includes('youtube-nocookie.com'))
      ) {
        return;
      }
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (!data) return;

        // Track ended -> automatically play next song
        const state =
          data.event === 'onStateChange'
            ? data.info
            : data.event === 'infoDelivery' && data.info && typeof data.info.playerState === 'number'
              ? data.info.playerState
              : null;

        if (state === 0 && tracks.length > 0) {
          userPausedRef.current = false;
          setCurrentIdx((prev) => (prev + 1) % tracks.length);
          setIsPlaying(true);
        } else if (state === 1) {
          setIsPlaying(true);
        }

        // Video embed error -> automatically skip to next song
        if (data.event === 'onError' && tracks.length > 1) {
          setCurrentIdx((prev) => (prev + 1) % tracks.length);
          setIsPlaying(true);
        }
      } catch {
        // ignore non-JSON messages
      }
    };

    window.addEventListener('message', onYtMessage);
    return () => window.removeEventListener('message', onYtMessage);
  }, [tracks.length]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
      userPausedRef.current = sessionStorage.getItem('aiyselle_music_paused') === '1';
      if (!userPausedRef.current) {
        setIsPlaying(true);
      }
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
      userPausedRef.current = false;
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('aiyselle_music_paused');
      }
      setIsPlaying(true);
      sendYtCommand('playVideo');
      setTimeout(() => sendYtCommand('playVideo'), 250);
      setTimeout(() => sendYtCommand('playVideo'), 800);
    };
    const onFirstInteraction = () => {
      if (userPausedRef.current) return;
      setIsPlaying(true);
      sendYtCommand('playVideo');
      setTimeout(() => sendYtCommand('playVideo'), 250);
    };
    window.addEventListener('aiyselle-music-updated', onUpdate);
    window.addEventListener('aiyselle-start-music', onAutoStart);
    window.addEventListener('pointerdown', onFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstInteraction, { once: true, passive: true });
    return () => {
      window.removeEventListener('aiyselle-music-updated', onUpdate);
      window.removeEventListener('aiyselle-start-music', onAutoStart);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
    };
  }, []);

  const safeIdx = tracks.length > 0 ? currentIdx % tracks.length : 0;
  const current = tracks[safeIdx] || tracks[0];

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !current) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: current.title,
        artist: current.artist || 'Aiyselle Radio',
        album: 'Aiyselle Store',
        artwork: current.videoId
          ? [
              {
                src: `https://i.ytimg.com/vi/${current.videoId}/hqdefault.jpg`,
                sizes: '480x360',
                type: 'image/jpeg',
              },
            ]
          : [],
      });
      navigator.mediaSession.setActionHandler('play', () => {
        userPausedRef.current = false;
        setIsPlaying(true);
        sendYtCommand('playVideo');
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        userPausedRef.current = true;
        setIsPlaying(false);
        sendYtCommand('pauseVideo');
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        userPausedRef.current = false;
        setCurrentIdx((prev) => (prev - 1 + tracks.length) % tracks.length);
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        userPausedRef.current = false;
        setCurrentIdx((prev) => (prev + 1) % tracks.length);
        setIsPlaying(true);
      });
    } catch {
      // ignore mediaSession errors on unsupported browsers
    }
  }, [current?.videoId, current?.title, current?.artist, tracks.length]);

  if (tracks.length === 0) return null;

  const handleTogglePlay = () => {
    if (isPlaying) {
      userPausedRef.current = true;
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('aiyselle_music_paused', '1');
      }
      sendYtCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('aiyselle_music_paused');
      }
      setIsPlaying(true);
      sendYtCommand('playVideo');
      setTimeout(() => sendYtCommand('playVideo'), 200);
    }
  };

  const handlePrev = () => {
    userPausedRef.current = false;
    setCurrentIdx((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => sendYtCommand('playVideo'), 350);
  };

  const handleNext = () => {
    userPausedRef.current = false;
    setCurrentIdx((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => sendYtCommand('playVideo'), 350);
  };

  return (
    <div
      className={`fixed left-3 sm:bottom-5 sm:left-5 z-30 flex flex-col items-start gap-2 ${
        hasMobileBottomNav ? 'bottom-20' : 'bottom-3'
      } ${viewMode === 'admin' ? 'pointer-events-none opacity-0' : ''}`}
    >
      {/* Preloaded audio-only YouTube Player */}
      {current?.videoId && (
        <div className="fixed bottom-0 left-0 w-[200px] h-[200px] opacity-[0.001] pointer-events-none -z-50 overflow-hidden">
          <iframe
            ref={iframeRef}
            key={current.videoId}
            width="200"
            height="200"
            src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1&playsinline=1&enablejsapi=1&rel=0${tracks.length === 1 ? `&loop=1&playlist=${current.videoId}` : ''}${origin ? `&origin=${encodeURIComponent(origin)}` : ''}`}
            title={current.title}
            allow="autoplay; encrypted-media"
            onLoad={() => {
              subscribeYtEvents();
              setTimeout(subscribeYtEvents, 300);
              if (!userPausedRef.current) {
                sendYtCommand('playVideo');
                setTimeout(() => sendYtCommand('playVideo'), 300);
                setTimeout(() => sendYtCommand('playVideo'), 900);
              }
            }}
          />
        </div>
      )}

      {/* Mini Playlist Popover */}
      {playlistOpen && (
      <div className="w-64 sm:w-72 p-3 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-pink-200 dark:border-slate-700 shadow-[0_12px_32px_rgba(255,107,149,0.2)] space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-150">
        <div className="flex items-center justify-between pb-1.5 border-b border-pink-100 dark:border-slate-700">
          <span className="font-fun font-bold text-xs text-[#0F172A] dark:text-white flex items-center gap-1.5">
            <MusicCuteIcon className="w-4 h-4" />
            <span>Aiyselle Radio ({tracks.length})</span>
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
                  userPausedRef.current = false;
                  setCurrentIdx(idx);
                  setIsPlaying(true);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-2xl text-[11px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-pink-50 dark:bg-pink-950/40 text-[#FF6B95] font-bold border border-pink-200'
                    : 'hover:bg-pink-50/50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={`https://img.youtube.com/vi/${t.videoId}/default.jpg`}
                    alt={t.title}
                    className="w-7 h-7 rounded-full object-cover border border-pink-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="truncate">{t.title}</div>
                    <div className="text-[9.5px] text-slate-400 truncate">{t.artist}</div>
                  </div>
                </div>
                {active && isPlaying && (
                  <span className="flex items-end gap-0.5 h-3 shrink-0">
                    <span className="w-0.5 h-2 bg-[#FF6B95] rounded-full animate-bounce" />
                    <span className="w-0.5 h-3 bg-[#8FD9B6] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-0.5 h-1.5 bg-[#FF6B95] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* Designer Vinyl Pill */}
      <div className="flex items-center gap-1.5 p-1 pr-2 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-pink-200/90 dark:border-slate-700 shadow-[0_8px_22px_rgba(255,107,149,0.18)]">
        {/* Spinning Vinyl Album Disc + Play/Pause Overlay */}
        <button
          type="button"
          onClick={handleTogglePlay}
          title={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
          className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#FF6B95] flex items-center justify-center cursor-pointer shrink-0 group"
          aria-label={isPlaying ? 'Pause Musik' : 'Play Musik'}
        >
          <img
            src={`https://img.youtube.com/vi/${current.videoId}/default.jpg`}
            alt={current.title}
            className={`w-full h-full object-cover ${isPlaying ? 'animate-spin' : ''}`}
            style={isPlaying ? { animationDuration: '6s' } : undefined}
          />
          <span className="absolute inset-0 bg-[#FF6B95]/65 group-hover:bg-[#FF6B95]/85 flex items-center justify-center text-white transition-colors">
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setPlaylistOpen((o) => !o)}
          className="max-w-[92px] sm:max-w-[125px] text-left cursor-pointer px-0.5"
          title="Pilih Lagu"
        >
          <span className="block text-[10.5px] font-black text-[#0F172A] dark:text-white truncate">
            {current.title}
          </span>
          <span className="block text-[9px] font-bold text-[#5CA984] truncate">
            {isPlaying ? current.artist || 'Playing' : 'Tap putar'}
          </span>
        </button>

        {tracks.length > 1 && (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              title="Sebelumnya"
              className="w-6 h-6 rounded-full bg-pink-50 hover:bg-pink-100 text-[#FF6B95] flex items-center justify-center cursor-pointer"
              aria-label="Lagu Sebelumnya"
            >
              <SkipBack className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              title="Berikutnya"
              className="w-6 h-6 rounded-full bg-pink-50 hover:bg-pink-100 text-[#FF6B95] flex items-center justify-center cursor-pointer"
              aria-label="Lagu Berikutnya"
            >
              <SkipForward className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setPlaylistOpen((o) => !o)}
          title="Playlist"
          className="w-6 h-6 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[#5CA984] flex items-center justify-center cursor-pointer shrink-0"
          aria-label="Daftar Lagu"
        >
          <ChevronUp className={`w-3 h-3 transition-transform ${playlistOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  );
}
