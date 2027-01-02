import {
  Download,
  Play,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import Antigravity from './Antigravity';
import ShinyText from './ShinyText';
import SplitText from './SplitText';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  skipAutoPlay?: boolean;
}

export function Hero({ onNavigate, skipAutoPlay = false }: HeroProps) {
  const { language, t } = useLanguage();
  const intro = EXTRA_LABELS[language].heroIntro;
  const resumeUrl = PORTFOLIO_DATA.owner.resumeUrl.trim();
  const antigravityConfig = useMemo(() => {
    if (typeof window === 'undefined') return { count: 3200, maxDpr: 1.5 };
    const isNarrow = window.innerWidth < 768;
    const lowCores =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
    if (isNarrow || lowCores) return { count: 2000, maxDpr: 1.25 };
    return { count: 3200, maxDpr: 1.5 };
  }, []);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userMutedRef = useRef<boolean | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const pendingResumeTimeRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isAutoMuted, setIsAutoMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(skipAutoPlay);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [isSurfaceReady, setIsSurfaceReady] = useState(false);
  const [showPosterAfterBackgroundEnd, setShowPosterAfterBackgroundEnd] = useState(skipAutoPlay);
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);

  const hasEndedRef = useRef(skipAutoPlay);
  hasEndedRef.current = hasEnded;
  const isMutedRef = useRef(false);
  isMutedRef.current = isMuted;
  const autoMutedRef = useRef(false);
  autoMutedRef.current = isAutoMuted;
  const videoErrorRef = useRef(false);
  videoErrorRef.current = videoError;
  const isSurfaceReadyRef = useRef(false);
  isSurfaceReadyRef.current = isSurfaceReady;

  const markSurfaceReady = () => {
    setIsSurfaceReady(true);
    setShowPosterAfterBackgroundEnd(false);
  };

  // Autoplay once on fresh page visit / refresh (skip when returning from certificates or other sub-views)
  useEffect(() => {
    if (skipAutoPlay) return;
    const video = videoRef.current;
    if (!video || videoError) return;

    let cancelled = false;

    const startPlayback = async () => {
      video.currentTime = 0;
      video.volume = 1;
      setHasEnded(false);
      setShowPosterAfterBackgroundEnd(false);

      // Attempt unmuted playback first
      const preferredMute = userMutedRef.current;
      video.muted = preferredMute ?? false;
      try {
        await video.play();
        if (!cancelled) {
          setIsMuted(video.muted);
          setIsAutoMuted(false);
          setIsPlaying(true);
          setNeedsManualPlay(false);
        }
        return;
      } catch {
        // Browser blocked unmuted autoplay before user gesture; fall back to muted autoplay
      }

      if (cancelled || preferredMute === true) return;
      video.muted = true;
      setIsMuted(true);
      setIsAutoMuted(true);

      try {
        await video.play();
        if (!cancelled) {
          setIsPlaying(true);
          setNeedsManualPlay(false);
        }
      } catch {
        if (!cancelled) {
          setIsPlaying(false);
          setNeedsManualPlay(true);
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [videoError, skipAutoPlay]);

  // Automatically unlock and turn ON audio on the visitor's very first interaction anywhere on the page
  useEffect(() => {
    if (!isAutoMuted || hasEnded || videoError) return;

    const unlockAudio = (event: Event) => {
      // Skip if the user tapped the dedicated sound button itself (its own handler takes over)
      if (event.target instanceof Element && event.target.closest('[data-sound-toggle]')) {
        return;
      }
      if (userMutedRef.current === true) return;

      const video = videoRef.current;
      if (!video || hasEndedRef.current) return;

      video.volume = 1;
      video.muted = false;
      setIsMuted(false);
      setIsAutoMuted(false);
      autoMutedRef.current = false;

      void video
        .play()
        .then(() => {
          setIsPlaying(true);
          setNeedsManualPlay(false);
          markSurfaceReady();
        })
        .catch(() => {
          // If browser still blocks unmuted playback on this gesture, keep video playing muted
          video.muted = true;
          setIsMuted(true);
          setIsAutoMuted(true);
          autoMutedRef.current = true;
          void video.play().catch(() => {});
        });
    };

    document.addEventListener('click', unlockAudio, { capture: true, passive: true });
    document.addEventListener('touchend', unlockAudio, { capture: true, passive: true });
    document.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

    return () => {
      document.removeEventListener('click', unlockAudio, { capture: true });
      document.removeEventListener('touchend', unlockAudio, { capture: true });
      document.removeEventListener('keydown', unlockAudio, { capture: true });
    };
  }, [isAutoMuted, hasEnded, videoError]);

  // Recover video decoder surface cleanly after app switches, lock/unlock, tab switches, or bfcache restore
  useEffect(() => {
    const clearResumeTimer = () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
    };

    const resumeVideoSurface = () => {
      const video = videoRef.current;
      if (!video) return;

      // Retry transient background error once connectivity / tab returns (capped, no reload loop)
      if (videoErrorRef.current) {
        if (retryCountRef.current < 2) {
          retryCountRef.current += 1;
          setVideoError(false);
          setIsSurfaceReady(false);
        }
        return;
      }

      // If video had already finished, show crisp poster image instead of an evicted black decoder frame
      if (hasEndedRef.current) {
        setShowPosterAfterBackgroundEnd(true);
        setIsSurfaceReady(false);
        return;
      }

      const savedTime = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      const shouldResumePlay = wasPlayingBeforeHideRef.current;
      const preferredMute = userMutedRef.current ?? isMutedRef.current;

      // Temporarily show poster while verifying / repainting the hardware video frame
      setIsSurfaceReady(false);
      video.muted = preferredMute;

      const finishResume = async () => {
        if (pendingResumeTimeRef.current !== null) {
          const target = pendingResumeTimeRef.current;
          pendingResumeTimeRef.current = null;
          if (target > 0 && Number.isFinite(video.duration) && target < video.duration) {
            try {
              video.currentTime = target;
            } catch {
              // Ignore seek errors while metadata stabilizes
            }
          }
        }
        if (shouldResumePlay && !hasEndedRef.current) {
          try {
            await video.play();
            setIsPlaying(true);
            setNeedsManualPlay(false);
          } catch {
            // Preserve user mute preference; only prompt manual play if blocked
            setIsPlaying(false);
            setNeedsManualPlay(true);
          }
        }
        if (video.readyState >= 2) {
          setIsSurfaceReady(true);
          setShowPosterAfterBackgroundEnd(false);
        }
      };

      if (video.readyState < 2) {
        if (retryCountRef.current < 2) {
          retryCountRef.current += 1;
          pendingResumeTimeRef.current = savedTime;
          try {
            video.load();
          } catch {
            // Ignore reload errors
          }
          clearResumeTimer();
          resumeTimerRef.current = window.setTimeout(() => {
            void finishResume();
          }, 250);
        }
        return;
      }

      // Force hardware decoder surface repaint on Android Chrome / iOS Safari without full reload
      try {
        if (savedTime > 0 && !video.seeking) {
          video.currentTime = savedTime;
        }
      } catch {
        // Ignore seek errors
      }
      clearResumeTimer();
      resumeTimerRef.current = window.setTimeout(() => {
        void finishResume();
      }, 60);
    };

    const onVisibilityChange = () => {
      const video = videoRef.current;
      if (document.visibilityState === 'hidden') {
        clearResumeTimer();
        if (video && !video.paused && !video.ended) {
          wasPlayingBeforeHideRef.current = true;
          video.pause();
        } else {
          wasPlayingBeforeHideRef.current = false;
        }
        return;
      }
      resumeVideoSurface();
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted || document.visibilityState === 'visible') {
        resumeVideoSurface();
      }
    };

    const onOnline = () => {
      if (document.visibilityState === 'visible' && (videoErrorRef.current || !isSurfaceReadyRef.current)) {
        retryCountRef.current = 0;
        resumeVideoSurface();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('online', onOnline);

    return () => {
      clearResumeTimer();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  const handleToggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    userMutedRef.current = nextMuted;
    autoMutedRef.current = false;
    setIsAutoMuted(false);
    video.volume = 1;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (video.paused && !hasEnded) {
      try {
        await video.play();
        setIsPlaying(true);
        setNeedsManualPlay(false);
        markSurfaceReady();
      } catch {
        // Ignore playback rejection
      }
    }
  };

  const handleReplay = async () => {
    const video = videoRef.current;
    if (!video) return;

    retryCountRef.current = 0;
    const preferredMute = userMutedRef.current ?? false;
    video.volume = 1;
    video.muted = preferredMute;
    setIsMuted(preferredMute);
    setIsAutoMuted(false);
    hasEndedRef.current = false;
    setHasEnded(false);
    setShowPosterAfterBackgroundEnd(false);
    setNeedsManualPlay(false);

    if (video.readyState < 2) {
      try {
        video.load();
      } catch {
        // Ignore reload errors
      }
    }
    try {
      video.currentTime = 0;
    } catch {
      // Ignore seek errors
    }

    try {
      await video.play();
      setIsPlaying(true);
      markSurfaceReady();
    } catch {
      if (userMutedRef.current === null) {
        video.muted = true;
        setIsMuted(true);
        setIsAutoMuted(true);
        await video.play().catch(() => {});
      }
    }
  };

  const handleManualStart = async () => {
    const video = videoRef.current;
    if (!video) return;

    retryCountRef.current = 0;
    const preferredMute = userMutedRef.current ?? false;
    video.volume = 1;
    video.muted = preferredMute;
    setIsMuted(preferredMute);
    setIsAutoMuted(false);
    hasEndedRef.current = false;
    setHasEnded(false);
    setShowPosterAfterBackgroundEnd(false);
    if (video.readyState < 2) {
      try {
        video.load();
      } catch {
        // Ignore reload errors
      }
    }
    try {
      video.currentTime = 0;
    } catch {
      // Ignore seek errors
    }
    try {
      await video.play();
      setIsPlaying(true);
      setNeedsManualPlay(false);
      markSurfaceReady();
    } catch {
      setNeedsManualPlay(true);
    }
  };

  const handleVideoSurfaceClick = () => {
    if (hasEnded) {
      void handleReplay();
      return;
    }
    if (needsManualPlay) {
      void handleManualStart();
      return;
    }
    if (isMuted) {
      void handleToggleSound();
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-[52px] pb-0 sm:pt-[58px] sm:pb-0.5 lg:pt-[60px] lg:pb-0.5 transition-colors duration-200"
    >
      {/* Unified Hero Background Layer — feathered to 0% alpha at the bottom so zero divider line appears above About Me */}
      <div
        aria-hidden="true"
        className="hero-bottom-feather pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="hero-backdrop absolute inset-0" />

        {/* Antigravity Particle Field — strictly clipped to Hero (above About), underneath all text & video */}
        <div className="absolute inset-0 overflow-hidden">
          <Antigravity
            colors={['#ffda00', '#00e1ee', '#ffffff']}
            colorMode="flow"
            count={antigravityConfig.count}
            magnetRadius={18}
            ringRadius={16}
            particleSize={1}
            autoAnimate={true}
            clickRipple={true}
            opacity={0.58}
            maxDevicePixelRatio={antigravityConfig.maxDpr}
          />
          {/* Soft dark scrim strictly behind foreground content to keep text crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07061B]/65 via-[#07061B]/25 to-transparent" />
        </div>

        {/* Subtle Ambient Accent Glows */}
        <div className="absolute -top-12 right-0 w-72 h-72 sm:w-[460px] sm:h-[460px] rounded-full bg-[#7C3AED]/14 dark:bg-[#6E28FA]/36 blur-[110px]" />
        <div className="absolute bottom-6 left-1/4 w-64 h-40 rounded-full bg-[#9333EA]/10 dark:bg-[#9E3EFF]/20 blur-[88px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-12 items-start gap-x-2 gap-y-1 md:gap-x-6 lg:gap-x-8">
          {/* Left Content Column — Compact requested hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 col-span-7 md:col-span-6 lg:col-span-7 flex flex-col items-start text-left gap-1.5 sm:gap-2 pt-3 sm:pt-5 md:pt-8 lg:pt-11"
          >
            {/* Greeting on top (bigger & pure white), Full Name together on one line below */}
            <div className="flex flex-col items-start gap-0.5">
              <SplitText
                tag="p"
                text={intro.greeting}
                className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-white leading-tight"
                effect="rise"
                splitType={language === 'en' ? 'chars' : 'words'}
                delay={50}
                duration={1.25}
                staggerFrom="start"
                trigger="load"
                hoverEffect="lift"
                loop={false}
                loopDelay={1.5}
                mask={false}
                textAlign="left"
              />
              <h1 className="relative inline-block font-display font-extrabold text-[19px] leading-[1.12] min-[360px]:text-[21px] min-[400px]:text-[23px] sm:text-[31px] md:text-[38px] lg:text-[46px] tracking-tight whitespace-nowrap">
                <span className="block text-purple-accent">{intro.fullName}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 block"
                >
                  <ShinyText
                    text={intro.fullName}
                    color="rgba(255, 255, 255, 0)"
                    shineColor="rgba(255, 255, 255, 0.92)"
                    speed={2}
                    shineWidth={40}
                    softness={0.8}
                    trigger="loop"
                    className="block"
                  />
                </span>
              </h1>
            </div>

            {/* Roles Line */}
            <p className="text-[11px] leading-[1.38] min-[380px]:text-[11.5px] sm:text-[13.5px] md:text-[15px] lg:text-[16px] font-medium text-[var(--text-muted)] max-w-lg">
              {intro.roles}
            </p>

            {/* Left-aligned Compact Button Pair on one line */}
            <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 pt-1.5 sm:pt-2 max-w-full">
              <a
                href="#contact"
                onClick={() => onNavigate('contact')}
                className="btn-primary !text-[10px] min-[380px]:!text-[10.5px] sm:!text-xs !min-h-[28px] sm:!min-h-[32px] !py-1 !px-2 sm:!px-3.5 gap-1 sm:gap-1.5 whitespace-nowrap shrink-0"
              >
                <Send className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" aria-hidden="true" />
                <span>{t.hero.hireMe}</span>
              </a>

              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download="SAYAN_KUMAR_PATRA_-_CV.pdf"
                  aria-label={t.about.downloadCv}
                  className="btn-outline !text-[10px] min-[380px]:!text-[10.5px] sm:!text-xs !min-h-[28px] sm:!min-h-[32px] !py-1 !px-2 sm:!px-3.5 gap-1 sm:gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'bn'
                      ? 'সিভি ডাউনলোড'
                      : language === 'hi'
                        ? 'CV डाउनलोड'
                        : 'CV Download'}
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setCvNoticeOpen((prev) => !prev)}
                  aria-label={t.about.downloadCv}
                  className="btn-outline !text-[10px] min-[380px]:!text-[10.5px] sm:!text-xs !min-h-[28px] sm:!min-h-[32px] !py-1 !px-2 sm:!px-3.5 gap-1 sm:gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'bn'
                      ? 'সিভি ডাউনলোড'
                      : language === 'hi'
                        ? 'CV डाउनलोड'
                        : 'CV Download'}
                  </span>
                </button>
              )}
            </div>

            {!resumeUrl && cvNoticeOpen && (
              <p className="text-[10.5px] sm:text-[11px] text-[var(--text-muted)]">
                {t.about.cvPendingNote}
              </p>
            )}
          </motion.div>

          {/* Single Seamless Blended Intro Video — Right side on mobile, tablet, and desktop (zero duplicate audio) */}
          <div className="col-span-5 md:col-span-6 lg:col-span-5 relative z-10 flex flex-col items-end justify-start -mt-3 sm:-mt-4 md:-mt-5 lg:-mt-6">
            <div className="relative w-[172px] min-[360px]:w-[192px] min-[400px]:w-[214px] sm:w-[270px] -mr-4 sm:-mr-6 md:mr-0 md:w-full md:max-w-[410px] lg:max-w-[465px] aspect-[10/9] flex items-center justify-center">
              {/* Soft Purple Studio Aura matching the video's ambient light */}
              <div
                aria-hidden="true"
                className="hero-video-aura pointer-events-none absolute -inset-4 sm:-inset-8 md:-inset-10 rounded-full blur-2xl"
              />

              {/* Always-available Poster Fallback Layer underneath video so slow loading or background eviction never shows a black box */}
              {!posterError && (
                <img
                  src={PORTFOLIO_DATA.owner.introVideoPosterUrl}
                  alt={t.common.ownerFullName}
                  onError={() => setPosterError(true)}
                  decoding="async"
                  className={`hero-video-mask pointer-events-none select-none absolute inset-0 z-[5] w-full h-full object-cover object-[50%_18%] brightness-[0.99] contrast-[1.03] transition-opacity duration-200 ${
                    videoError || !isSurfaceReady || showPosterAfterBackgroundEnd
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                />
              )}

              {!videoError ? (
                <>
                  <video
                    ref={videoRef}
                    src={PORTFOLIO_DATA.owner.introVideoUrl}
                    poster={PORTFOLIO_DATA.owner.introVideoPosterUrl}
                    aria-label={t.hero.introVideoLabel}
                    playsInline
                    preload={skipAutoPlay ? 'none' : 'auto'}
                    autoPlay={!skipAutoPlay}
                    muted={isMuted}
                    onLoadedData={() => {
                      if (pendingResumeTimeRef.current !== null && videoRef.current) {
                        const target = pendingResumeTimeRef.current;
                        pendingResumeTimeRef.current = null;
                        if (target > 0 && Number.isFinite(videoRef.current.duration) && target < videoRef.current.duration) {
                          try {
                            videoRef.current.currentTime = target;
                          } catch {
                            // Ignore seek error
                          }
                        }
                      }
                      retryCountRef.current = 0;
                      if (!hasEndedRef.current) {
                        markSurfaceReady();
                      }
                    }}
                    onCanPlay={() => {
                      if (!showPosterAfterBackgroundEnd) markSurfaceReady();
                    }}
                    onSeeked={() => {
                      if (!showPosterAfterBackgroundEnd) markSurfaceReady();
                    }}
                    onPlaying={() => {
                      retryCountRef.current = 0;
                      setIsPlaying(true);
                      markSurfaceReady();
                    }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setHasEnded(true);
                      wasPlayingBeforeHideRef.current = false;
                    }}
                    onStalled={() => {
                      if (videoRef.current && videoRef.current.readyState < 2) {
                        setIsSurfaceReady(false);
                      }
                    }}
                    onError={() => {
                      setIsSurfaceReady(false);
                      setVideoError(true);
                    }}
                    onClick={handleVideoSurfaceClick}
                    className={`hero-video-mask relative z-10 w-full h-full object-cover object-[50%_18%] select-none cursor-pointer brightness-[0.99] contrast-[1.03] transition-opacity duration-200 ${
                      isSurfaceReady && !showPosterAfterBackgroundEnd
                        ? 'opacity-100'
                        : 'opacity-0'
                    }`}
                  />

                  {/* Fallback manual Play trigger only if browser strictly blocks muted autoplay */}
                  {needsManualPlay && !hasEnded && (
                    <button
                      type="button"
                      onClick={handleManualStart}
                      aria-label={t.hero.playIntro}
                      className="btn-primary absolute z-20 bottom-3 md:bottom-6 text-[11px] sm:text-xs md:text-sm !min-h-[34px] md:!min-h-[42px] !px-3 md:!px-5"
                    >
                      <Play className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" aria-hidden="true" />
                      <span>{t.hero.playIntro}</span>
                    </button>
                  )}
                </>
              ) : posterError ? (
                <div className="relative z-10 w-full max-w-[320px] aspect-square rounded-full glass-card flex flex-col items-center justify-center gap-2">
                  <span className="font-display text-3xl md:text-5xl font-bold text-[var(--accent-text)]">
                    SKP
                  </span>
                  <span className="text-[11px] md:text-sm text-[var(--text-muted)] text-center px-2">
                    {t.common.ownerFullName}
                  </span>
                </div>
              ) : null}
              {/* Icon-only Video Controls positioned neatly near the shirt/chest area */}
              {!videoError && (
                <div className="pointer-events-none absolute z-20 inset-x-0 bottom-[18%] sm:bottom-[20%] md:bottom-[21%] flex items-center justify-center">
                  {!hasEnded && isPlaying && (
                    <button
                      type="button"
                      data-sound-toggle="true"
                      onClick={handleToggleSound}
                      aria-label={isMuted ? t.hero.soundOff : t.hero.soundOn}
                      title={isMuted ? t.hero.soundOff : t.hero.soundOn}
                      className="pointer-events-auto w-6 h-6 sm:w-[26px] sm:h-[26px] rounded-full bg-[var(--surface-elevated-bg)]/85 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
                    >
                      {isMuted ? (
                        <VolumeX
                          className="w-3 h-3 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Volume2
                          className="w-3 h-3 text-[var(--accent-text)] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )}

                  {hasEnded && (
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label={t.hero.replayVideo}
                      title={t.hero.replayVideo}
                      className="pointer-events-auto w-6 h-6 sm:w-[26px] sm:h-[26px] rounded-full bg-[var(--surface-elevated-bg)]/85 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
                    >
                      <RotateCcw
                        className="w-3 h-3 text-[var(--accent-text)] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
