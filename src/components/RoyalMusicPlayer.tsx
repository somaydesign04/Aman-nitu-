import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface RoyalMusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  visible: boolean;
}

/**
 * Extracts a 11-character YouTube video ID from standard watch, share, embed, or shorts URLs.
 */
function extractYouTubeVideoId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      return parsed.pathname.slice(1).split('/')[0] || null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const match = parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/);
      if (match?.[1]) return match[1];
    }
  } catch {
    const fallback = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    if (fallback?.[1]) return fallback[1];
  }
  return null;
}

/**
 * Optional Royal Background Music Player.
 * - Never autoplays before user interaction.
 * - Priority 1: Plays configured `weddingConfig.music.youtubeUrl` via YouTube IFrame JS API
 *   (mounted only upon user tap so browsers allow playback, looped cleanly, controllable via Music On/Off).
 * - Priority 2: Plays direct audio file (`weddingConfig.music.audioUrl`) if configured.
 * - Priority 3: Synthesizes gentle Web Audio Indian classical ambience when neither URL is set.
 */
export const RoyalMusicPlayer: React.FC<RoyalMusicPlayerProps> = ({
  isPlaying,
  onToggle,
  visible,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [hasActivatedYouTube, setHasActivatedYouTube] = useState(false);

  const youtubeVideoId = useMemo(
    () => extractYouTubeVideoId(weddingConfig.music.youtubeUrl || ''),
    []
  );
  const customAudioUrl = (weddingConfig.music.audioUrl || '').trim();

  const sendYouTubeCommand = (func: string, args: unknown[] = []) => {
    const frameWindow = iframeRef.current?.contentWindow;
    if (!frameWindow) return;
    frameWindow.postMessage(
      JSON.stringify({
        event: 'command',
        func,
        args,
      }),
      '*'
    );
  };

  // Mount YouTube iframe on first user activation, then control play/pause via postMessage
  useEffect(() => {
    if (!youtubeVideoId) return;

    if (isPlaying && !hasActivatedYouTube) {
      setHasActivatedYouTube(true);
      return;
    }

    if (!hasActivatedYouTube) return;

    if (isPlaying) {
      sendYouTubeCommand('unMute');
      sendYouTubeCommand('setVolume', [70]);
      sendYouTubeCommand('playVideo');
    } else {
      sendYouTubeCommand('pauseVideo');
    }
  }, [isPlaying, youtubeVideoId, hasActivatedYouTube]);

  // Direct Audio File or Web Audio Fallback (only when no YouTube URL is configured)
  useEffect(() => {
    if (youtubeVideoId) return;

    if (customAudioUrl) {
      if (!audioElRef.current) {
        const audio = new Audio(customAudioUrl);
        audio.loop = true;
        audio.volume = 0.45;
        audioElRef.current = audio;
      }

      if (isPlaying) {
        audioElRef.current.play().catch(() => {});
      } else {
        audioElRef.current.pause();
      }
      return;
    }

    if (isPlaying) {
      try {
        if (!ctxRef.current) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
          const ctx = new AudioCtx();
          ctxRef.current = ctx;

          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, ctx.currentTime);
          master.connect(ctx.destination);
          masterGainRef.current = master;

          const droneFreqs = [146.83, 220.0, 293.66];
          droneFreqs.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const oscGain = ctx.createGain();

            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(480, ctx.currentTime);
            oscGain.gain.setValueAtTime(idx === 0 ? 0.06 : 0.032, ctx.currentTime);

            osc.connect(filter);
            filter.connect(oscGain);
            oscGain.connect(master);
            osc.start();
          });
        }

        const ctx = ctxRef.current;
        const master = masterGainRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        if (master) {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 1.4);
        }

        const yamanNotes = [293.66, 329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 587.33];
        let step = 0;

        const playGentlePluck = () => {
          const activeCtx = ctxRef.current;
          const activeMaster = masterGainRef.current;
          if (!activeCtx || !activeMaster || activeCtx.state !== 'running') return;

          const now = activeCtx.currentTime;
          const note = yamanNotes[(step * 3 + Math.floor(step / 4)) % yamanNotes.length];
          step += 1;

          const osc = activeCtx.createOscillator();
          const env = activeCtx.createGain();
          const filter = activeCtx.createBiquadFilter();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(note, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1400, now);

          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

          osc.connect(filter);
          filter.connect(env);
          env.connect(activeMaster);

          osc.start(now);
          osc.stop(now + 3.0);
        };

        playGentlePluck();
        intervalRef.current = window.setInterval(playGentlePluck, 2400);
      } catch {
        // Ignore if Web Audio unavailable
      }
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (ctxRef.current && masterGainRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, youtubeVideoId, customAudioUrl]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const originParam =
    typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';

  const youtubeEmbedSrc = youtubeVideoId
    ? `https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&loop=1&playlist=${youtubeVideoId}&enablejsapi=1&controls=0&disablekb=1&fs=0&modestbranding=1&playsinline=1&rel=0${originParam}`
    : '';

  const handleToggleClick = () => {
    if (youtubeVideoId && hasActivatedYouTube) {
      if (isPlaying) {
        sendYouTubeCommand('pauseVideo');
      } else {
        sendYouTubeCommand('unMute');
        sendYouTubeCommand('setVolume', [75]);
        sendYouTubeCommand('playVideo');
      }
    }
    onToggle();
  };

  return (
    <>
      {/* Off-screen YouTube Audio Player (mounted strictly after user interaction) */}
      {youtubeVideoId && hasActivatedYouTube && (
        <div
          aria-hidden="true"
          className="fixed -left-[9999px] -top-[9999px] w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
        >
          <iframe
            ref={iframeRef}
            title="Wedding Background Music"
            src={youtubeEmbedSrc}
            width="200"
            height="200"
            allow="autoplay; encrypted-media"
            onLoad={() => {
              const frameWindow = iframeRef.current?.contentWindow;
              if (frameWindow) {
                frameWindow.postMessage(JSON.stringify({ event: 'listening' }), '*');
              }
              if (isPlaying) {
                sendYouTubeCommand('unMute');
                sendYouTubeCommand('setVolume', [75]);
                sendYouTubeCommand('playVideo');
              } else {
                sendYouTubeCommand('pauseVideo');
              }
            }}
          />
        </div>
      )}

      {visible && (
        <button
          type="button"
          onClick={handleToggleClick}
          aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Mute Music' : 'Play Wedding Music'}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#3A0718]/92 text-[#F7EEDC] border border-[#D4AE5E]/70 shadow-[0_10px_28px_rgba(24,3,10,0.55)] hover:border-[#F5DF9F] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C58B] cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#E8C984]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#D4AE5E]/70" />
          )}
          <span className="font-display text-[11px] tracking-[0.16em] uppercase whitespace-nowrap shrink-0 hidden sm:inline">
            {isPlaying ? 'Music On' : 'Music Off'}
          </span>
        </button>
      )}
    </>
  );
};
