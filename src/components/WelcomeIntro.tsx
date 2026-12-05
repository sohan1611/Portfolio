"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { siteCopy } from "@/data/portfolio";
import { trapTab } from "@/lib/site-interactions";

function subscribeToIntro(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-intro"] });
  return () => observer.disconnect();
}

function isIntroPlaying() {
  return document.documentElement.dataset.intro === "play";
}

const noServerIntro = () => false;

export function WelcomeIntro() {
  const playing = useSyncExternalStore(subscribeToIntro, isIntroPlaying, noServerIntro);
  return playing ? <IntroDialog /> : null;
}

function IntroDialog() {
  const coverRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const cover = coverRef.current;
    const video = videoRef.current;
    const skipButton = skipRef.current;
    if (!cover || !video || !skipButton || !isIntroPlaying()) return;

    const { dataset } = document.documentElement;
    const main = document.getElementById("main-content");
    const background = document.querySelectorAll<HTMLElement>(
      'body > :is(#main-content, .site-shell, a[href="#main-content"]):not([inert])',
    );
    const elapsed = performance.now() - Number(dataset.introStarted);
    let fadeTimer: number | undefined;
    let disposed = false;
    let skipping = false;

    function restoreBackground() {
      background.forEach((element) => element.removeAttribute("inert"));
    }

    function finish() {
      if (disposed || !isIntroPlaying()) return;

      try {
        // The local date the head script decided on, so a visit that starts at 23:59 counts
        // for that day and the intro shows again the next morning.
        localStorage.setItem("sohan16:intro-seen", dataset.introDay ?? "");
      } catch {
        // The intro can still close with storage disabled.
      }

      restoreBackground();
      delete dataset.intro;
      delete dataset.introStarted;
      delete dataset.introDay;
      (main ?? document.body).focus({ preventScroll: true });
    }

    if (elapsed >= 2500 || video.error) {
      finish();
      return;
    }

    const startupTimer = window.setTimeout(finish, 2500 - elapsed);
    const hardCap = window.setTimeout(finish, 7000 - elapsed);

    const fade = (duration: number) => {
      window.clearTimeout(fadeTimer);
      cover.style.transitionDuration = `${duration}ms`;
      cover.dataset.fading = "";
      fadeTimer = window.setTimeout(finish, duration);
    };

    function skip() {
      if (skipping) return;
      skipping = true;
      fade(250);
    }

    function onPlaying() {
      window.clearTimeout(startupTimer);
    }

    function onEnded() {
      if (!skipping) {
        fadeTimer = window.setTimeout(() => fade(600), 400);
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skip();
      } else {
        trapTab(event, [skipButton]);
      }
    };

    background.forEach((element) => element.setAttribute("inert", ""));
    video.addEventListener("playing", onPlaying);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", finish);
    skipButton.addEventListener("click", skip);
    document.addEventListener("keydown", onKeyDown);
    skipButton.focus({ preventScroll: true });
    void video.play().catch(finish);

    return () => {
      disposed = true;
      window.clearTimeout(startupTimer);
      window.clearTimeout(hardCap);
      window.clearTimeout(fadeTimer);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", finish);
      skipButton.removeEventListener("click", skip);
      document.removeEventListener("keydown", onKeyDown);
      restoreBackground();
    };
  }, []);

  return (
    <div ref={coverRef} className="intro-cover" role="dialog" aria-modal="true" aria-label={siteCopy.introLabel}>
      {/* No poster: a poster shows until the first frame decodes, and the old one (the finished
          signature) flashed before the drawing began. Frame 0 is the plain #14130f background,
          the same colour as the cover, so the hand-off from cover to video is invisible. */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      >
        <source src="/intro/welcome.webm" type={'video/webm; codecs="av01.0.08M.10"'} />
        <source src="/intro/welcome.mp4" type="video/mp4" />
      </video>
      <button
        ref={skipRef}
        type="button"
        className="absolute right-4 bottom-4 min-h-11 min-w-11 rounded-sm px-3 text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:ring-1 focus-visible:ring-ring"
      >
        {siteCopy.skipIntro}
      </button>
    </div>
  );
}
