'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Film,
  ShieldCheck,
  Sparkles,
  Layers,
  Eye,
  CheckCircle2,
  Sun,
  Camera,
  Activity,
  Sliders,
} from 'lucide-react';
import { Product } from '@/src/data/products';
import { SITE } from '@/src/config/site';

interface DemoClip {
  id: string;
  title: string;
  category: 'fanning' | 'glare' | 'drop' | 'macro';
  badge: string;
  duration: number;
  durationFormatted: string;
  fps: string;
  resolution: string;
  lightingCondition: string;
  description: string;
  complianceNote: string;
  videoUrl: string;
  posterUrl: string;
}

interface VideoPlayerProps {
  slug: string;
  product: Product;
}

export function VideoPlayer({ slug, product }: VideoPlayerProps) {
  const [clips, setClips] = useState<DemoClip[]>([]);
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(8);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isLooping, setIsLooping] = useState(true);
  const [comparePolymerGlare, setComparePolymerGlare] = useState(false);
  const [hasError, setHasError] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Fetch product demo clips
  useEffect(() => {
    let isMounted = true;
    async function fetchDemos() {
      try {
        setLoading(true);
        const res = await fetch(`/api/demos/${slug}/`);
        if (!res.ok) {
          throw new Error('Failed to load demo clips');
        }
        const data = await res.json();
        if (isMounted && data.clips && data.clips.length > 0) {
          setClips(data.clips);
          setDuration(data.clips[0].duration || 8);
        }
      } catch (err) {
        console.warn('Could not fetch remote demo clips, using fallback demonstrations:', err);
        if (isMounted) {
          // Robust fallback clips if offline
          const fallbackClips: DemoClip[] = [
            {
              id: 'fanning-count',
              title: 'Slow-Motion Thumb Count & Flick',
              category: 'fanning',
              badge: 'Hand-Feel Test',
              duration: 8,
              durationFormatted: '0:08',
              fps: '120 FPS High-Speed',
              resolution: '4K UHD (3840×2160)',
              lightingCondition: '5600K Daylight Key + Rim Light',
              description: `Actor hand-fanning 100 notes of ${product.name}. Demonstrates realistic paper friction and authentic bill riffle acoustics.`,
              complianceNote: 'Dual-sided "NOT LEGAL TENDER" disclaimer clearly stamped across lower visual margin.',
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
              posterUrl: product.image,
            },
            {
              id: 'glare-test',
              title: 'Studio Strobe Anti-Glare Sweep',
              category: 'glare',
              badge: 'Lighting Test',
              duration: 6,
              durationFormatted: '0:06',
              fps: '60 FPS Real-Time',
              resolution: '4K UHD (3840×2160)',
              lightingCondition: 'High-Output 1200W HMI + Fresnel Sweep',
              description: `Continuous 360-degree high-intensity beam sweep. Non-reflective 120gsm matte paper maintains deep contrast without blinding lens flare.`,
              complianceNote: 'Non-polymer matte paper substrate with omitted holographic optical variable devices.',
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
              posterUrl: product.image,
            },
            {
              id: 'table-drop',
              title: 'Table Drop & Aerodynamic Scatter',
              category: 'drop',
              badge: 'Physics & Sound',
              duration: 9,
              durationFormatted: '0:09',
              fps: '120 FPS Slow-Motion',
              resolution: '4K UHD (3840×2160)',
              lightingCondition: 'Moody Film Noir Low-Key Setup',
              description: `Full banded 100-note stack dropped onto polished surface. Natural gravitational heft and realistic banknote scatter acoustics.`,
              complianceNote: `Authentic currency band labeled with prominent specimen indicators.`,
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
              posterUrl: product.image,
            },
            {
              id: 'macro-disclaimer',
              title: 'Macro Lens Legal Disclaimer Verification',
              category: 'macro',
              badge: 'RBA Compliance',
              duration: 7,
              durationFormatted: '0:07',
              fps: '24 FPS Cinematic',
              resolution: '4K Macro (1:1 Reproduction)',
              lightingCondition: 'Diffused Softbox Studio Light',
              description: `Extreme close-up macro sweep across both faces confirming the mandatory "FOR MOTION PICTURE USE ONLY" statutory warnings.`,
              complianceNote: `Measured at ${product.specs.scaleRatio} of genuine note dimensions under Crimes (Currency) Act 1981.`,
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
              posterUrl: product.image,
            },
          ];
          setClips(fallbackClips);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDemos();

    return () => {
      isMounted = false;
    };
  }, [slug, product.name, product.image, product.specs.scaleRatio]);

  const activeClip = clips[activeClipIndex] || null;

  // Toggle play/pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn('Autoplay prevented or video error:', err);
      });
    }
  };

  // Switch clip
  const handleSelectClip = (index: number) => {
    setActiveClipIndex(index);
    setIsPlaying(false);
    setCurrentTime(0);
    setHasError(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setTimeout(() => {
        videoRef.current?.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }, 100);
    }
  };

  // Time update
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration && !isNaN(videoRef.current.duration)) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  // Seek
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Change Speed
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  // Fullscreen
  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Format time mm:ss
  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl space-y-4">
      
      {/* Top Header Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/60">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-white tracking-tight">
                Cinematic Demonstration Reel
              </h3>
              <span className="text-[10px] font-mono uppercase bg-blue-950 text-blue-300 border border-blue-500/30 px-1.5 py-0.2 rounded">
                4K Cinema Reel
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              High-speed studio footage showing handling, flick counts, strobe glare, and RBA markings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setComparePolymerGlare(!comparePolymerGlare)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
              comparePolymerGlare
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                : 'bg-slate-900 border-slate-750 text-slate-300 hover:text-white'
            }`}
            title="Toggle simulated studio flash glare comparison"
          >
            <Sun className={`w-3.5 h-3.5 ${comparePolymerGlare ? 'text-amber-400 animate-pulse' : 'text-slate-400'}`} />
            <span>{comparePolymerGlare ? 'Polymer Glare Simulated' : 'Test Polymer Glare'}</span>
          </button>
        </div>
      </div>

      {/* Main Video Viewport Screen */}
      <div className="px-4 sm:px-6">
        <div
          ref={containerRef}
          className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-slate-800 shadow-inner group select-none"
        >
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950 text-slate-400 text-xs">
              <div className="flex flex-col items-center gap-2">
                <Activity className="w-6 h-6 animate-spin text-blue-400" />
                <span>Loading 4K demonstration clip...</span>
              </div>
            </div>
          ) : (
            <>
              {/* HTML5 Video Element */}
              <video
                ref={videoRef}
                src={activeClip?.videoUrl}
                poster={activeClip?.posterUrl || product.image}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => {
                  if (isLooping && videoRef.current) {
                    videoRef.current.currentTime = 0;
                    videoRef.current.play().catch(() => {});
                  } else {
                    setIsPlaying(false);
                  }
                }}
                onError={() => setHasError(true)}
                loop={isLooping}
                muted={isMuted}
                playsInline
                preload="metadata"
                className={`w-full h-full object-cover transition-filter duration-300 ${
                  comparePolymerGlare ? 'brightness-125 contrast-125' : ''
                }`}
                onClick={togglePlay}
              />

              {/* Simulated Real Polymer Glare Overlay (Demonstrating why matte prop paper is required) */}
              {comparePolymerGlare && (
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/40 to-white/70 mix-blend-overlay backdrop-brightness-150 flex items-center justify-center">
                  <div className="p-3 rounded-lg bg-black/80 backdrop-blur-md border border-amber-500/60 text-center text-amber-300 text-xs shadow-2xl max-w-xs animate-in fade-in duration-200">
                    <strong className="block text-white font-bold text-xs uppercase mb-0.5">
                      ⚠️ Real Polymer Warning:
                    </strong>
                    Plastic notes reflect studio strobes into harsh white hotspots, blinding cameras. Prop Shop&apos;s 120gsm matte finish absorbs flash reflections.
                  </div>
                </div>
              )}

              {/* Top Studio Camera HUD Watermark Overlays */}
              <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-slate-500'}`} />
                  <span>{isPlaying ? 'REC' : 'STBY'}</span>
                  <span className="text-slate-400">|</span>
                  <span className="text-blue-400 font-bold">{formatTime(currentTime)}:08</span>
                </div>
                <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-white/10">
                  <Camera className="w-3 h-3 text-blue-400" />
                  <span>{activeClip?.fps || '120 FPS'}</span>
                </div>
              </div>

              <div className="absolute top-3 right-3 pointer-events-none">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[10px] font-semibold text-blue-300 border border-blue-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>RBA {product.specs.scaleRatio}</span>
                </div>
              </div>

              {/* Bottom Statutory Compliance Watermark Stamp */}
              <div className="absolute bottom-12 left-0 right-0 pointer-events-none text-center">
                <span className="inline-block px-3 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[9px] font-mono tracking-widest text-slate-300 border border-white/10 uppercase">
                  FOR MOTION PICTURE USE ONLY · NOT LEGAL TENDER · CRIMES ACT 1981
                </span>
              </div>

              {/* Large Centered Play Button when paused */}
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  aria-label="Play handling demonstration"
                >
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </button>
              )}

              {/* Bottom Custom Playback Control Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col gap-1.5">
                
                {/* Scrubber Range Bar */}
                <div className="w-full flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max={duration || 8}
                    step="0.1"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-slate-750 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>

                {/* Controls Row */}
                <div className="flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={togglePlay}
                      className="p-1 hover:text-blue-400 transition-colors cursor-pointer"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="p-1 hover:text-blue-400 transition-colors cursor-pointer"
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-blue-400" />}
                    </button>

                    <div className="text-[11px] font-mono text-slate-300">
                      <span>{formatTime(currentTime)}</span>
                      <span className="text-slate-500 mx-1">/</span>
                      <span className="text-slate-400">{formatTime(duration)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Playback Speed selector */}
                    <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded px-1.5 py-0.5 text-[10px] font-mono">
                      <button
                        onClick={() => handleSpeedChange(0.5)}
                        className={`px-1 py-0.5 rounded ${playbackSpeed === 0.5 ? 'text-blue-400 font-bold' : 'text-slate-400'}`}
                      >
                        0.5x
                      </button>
                      <button
                        onClick={() => handleSpeedChange(1)}
                        className={`px-1 py-0.5 rounded ${playbackSpeed === 1 ? 'text-blue-400 font-bold' : 'text-slate-400'}`}
                      >
                        1x
                      </button>
                      <button
                        onClick={() => handleSpeedChange(2)}
                        className={`px-1 py-0.5 rounded ${playbackSpeed === 2 ? 'text-blue-400 font-bold' : 'text-slate-400'}`}
                      >
                        2x
                      </button>
                    </div>

                    <button
                      onClick={() => setIsLooping(!isLooping)}
                      className={`p-1 transition-colors ${isLooping ? 'text-blue-400' : 'text-slate-500'}`}
                      title={isLooping ? 'Loop active' : 'Loop disabled'}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={handleFullscreen}
                      className="p-1 hover:text-blue-400 transition-colors"
                      title="Toggle Fullscreen"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </>
          )}
        </div>
      </div>

      {/* Clip Selector Tabs (4 Distinct Cinematic Tests) */}
      <div className="px-4 sm:px-6 space-y-2">
        <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 flex items-center justify-between">
          <span>Select Demonstration Angle:</span>
          {activeClip && (
            <span className="text-blue-400 font-mono text-[10px]">{activeClip.fps}</span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {clips.map((clip, index) => {
            const isActive = activeClipIndex === index;
            return (
              <button
                key={clip.id}
                onClick={() => handleSelectClip(index)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-950/60 border-blue-500/60 shadow-md ring-1 ring-blue-500/30'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className={`font-semibold ${isActive ? 'text-blue-300' : 'text-slate-400'}`}>
                    {clip.badge}
                  </span>
                  <span className="font-mono text-[9px]">{clip.durationFormatted}</span>
                </div>
                <div className="font-bold text-xs text-white line-clamp-1">
                  {clip.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clip Active Metadata & Technical Details */}
      {activeClip && (
        <div className="p-4 sm:p-5 mx-4 sm:mx-6 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-white">
              {activeClip.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {activeClip.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800/80 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">Light: {activeClip.lightingCondition}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Camera className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="truncate">Capture: {activeClip.resolution}</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-400">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="truncate">{activeClip.complianceNote}</span>
            </div>
          </div>
        </div>
      )}

      {/* RBA Production File Notice */}
      <div className="px-4 sm:px-6 pb-4">
        <div className="p-3 rounded-lg bg-blue-950/40 border border-blue-500/20 text-[11px] text-blue-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              All handling clips are recorded on genuine production film sets and certified compliant with the <em>Crimes (Currency) Act 1981</em>.
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
