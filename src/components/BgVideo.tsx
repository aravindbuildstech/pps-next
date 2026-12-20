"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const KEY = "vid-motion";

/**
 * Decorative background video with the shared thin-ring play/pause toggle (shared-base video-toggle, WCAG 2.2.2).
 * Start state: the saved choice (localStorage "vid-motion"), else paused under reduced motion or Save-Data, else playing.
 * Below 600px the video stays on its poster and no file downloads. Auto-pauses off screen (never saved).
 */
export function BgVideo({
  name,
  className,
  videoClassName,
  toggleClassName,
  objectPosition,
  onPlayingChange,
}: {
  /** file stem in /assets/video, e.g. "pps-hero-aerial" (expects -1280.mp4, -1920.mp4 and -poster.webp) */
  name: string;
  className?: string;
  videoClassName?: string;
  toggleClassName?: string;
  objectPosition?: string;
  onPlayingChange?: (playing: boolean) => void;
}) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [phone, setPhone] = useState(true);
  const [failed, setFailed] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = v.current;
    if (!video) return;
    const pm = matchMedia("(max-width: 599px)");
    const rm = matchMedia("(prefers-reduced-motion: reduce)");
    const saver = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    userPaused.current = saved === "paused" ? true : saved === "playing" ? false : rm.matches || saver;

    const tryPlay = () => {
      if (pm.matches) return;
      video.play().catch(() => {});
    };
    const sync = () => {
      const p = !video.paused && !video.ended;
      setPlaying(p);
      onPlayingChange?.(p);
    };
    const applyPhone = () => {
      setPhone(pm.matches);
      if (pm.matches) video.pause();
    };
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    const onRm = (e: MediaQueryListEvent) => {
      if (e.matches && !video.paused) {
        userPaused.current = true;
        video.pause();
      }
    };
    rm.addEventListener("change", onRm);
    pm.addEventListener("change", applyPhone);
    applyPhone();

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        if (!video.paused) video.pause();
      } else if (!userPaused.current) tryPlay();
    });
    io.observe(video.parentElement ?? video);
    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
      rm.removeEventListener("change", onRm);
      pm.removeEventListener("change", applyPhone);
      io.disconnect();
    };
  }, [onPlayingChange]);

  /* Sources render only once we know this is not a phone; load and maybe play after that render. */
  useEffect(() => {
    const video = v.current;
    if (!video || phone) return;
    video.preload = "metadata";
    video.load();
    if (!userPaused.current) video.play().catch(() => {});
  }, [phone]);

  const toggle = () => {
    const video = v.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      try {
        localStorage.setItem(KEY, "playing");
      } catch {}
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      try {
        localStorage.setItem(KEY, "paused");
      } catch {}
      video.pause();
    }
  };

  return (
    <>
      <div className={cn("overflow-hidden forced-colors:hidden", className)} aria-hidden="true">
        <video
          ref={v}
          className={cn("absolute inset-0 size-full object-cover", videoClassName)}
          style={objectPosition ? { objectPosition } : undefined}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          width={1920}
          height={1080}
          poster={`/assets/video/${name}-poster.webp`}
          onError={(e) => e.currentTarget.error && setFailed(true)}
        >
          {!phone && (
            <>
              <source src={`/assets/video/${name}-1280.mp4`} type="video/mp4" media="(max-width: 767px)" />
              <source src={`/assets/video/${name}-1920.mp4`} type="video/mp4" />
            </>
          )}
        </video>
      </div>
      <button
        type="button"
        hidden={phone || failed}
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className={cn(
          "group absolute right-[max(12px,calc(max(20px,(100%-1200px)/2)-8px))] bottom-5 z-[2] grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-white focus-visible:shadow-[0_0_0_4px_rgba(0,0,0,.5)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-white forced-colors:hidden",
          toggleClassName,
        )}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none block size-[30px] fill-none stroke-current stroke-[1.4] opacity-[.82] [filter:drop-shadow(0_0_1.5px_rgba(0,0,0,.75))_drop-shadow(0_1px_3px_rgba(0,0,0,.45))] [stroke-linecap:round] [stroke-linejoin:round] group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <circle cx="12" cy="12" r="11" />
          {playing ? <path d="M9.5 8v8M14.5 8v8" /> : <path d="M10 8.2l5.6 3.8-5.6 3.8z" className="fill-current stroke-none" />}
        </svg>
      </button>
    </>
  );
}
