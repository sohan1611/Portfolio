"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { siteCopy, type Project } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
import type { Cue } from "@/lib/vtt";

type LoadState =
  | { status: "idle" | "loading" | "error" }
  | { status: "ready"; objectUrl: string };

function formatChapterTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export function ProjectVideo({ title, video, transcript }: {
  title: string;
  video: NonNullable<Project["demoVideo"]>;
  // The caption cues, read from the WebVTT file at build time.
  transcript?: Cue[];
}) {
  const captionId = useId();
  const [loadState, setLoadState] = useState<LoadState>({ status: "idle" });
  const [progress, setProgress] = useState<number | null>(null);
  const player = useRef<HTMLVideoElement>(null);
  const download = useRef<AbortController | null>(null);
  const objectUrl = useRef<string | null>(null);
  const pendingStart = useRef<number | null>(null);
  const pendingSeek = useRef<AbortController | null>(null);
  const startedFromOverlay = useRef(false);
  // The play button unmounts while loading; keep keyboard focus on the status that replaces it.
  const loadingStatus = useRef<HTMLDivElement>(null);

  const playFrom = useCallback((start: number | null) => {
    const element = player.current;
    if (!element) return;

    pendingSeek.current?.abort();
    pendingSeek.current = null;

    const seekAndPlay = () => {
      if (start !== null) element.currentTime = start;
      void element.play().catch(() => {});
    };

    if (start !== null && element.readyState < 1) {
      const controller = new AbortController();
      pendingSeek.current = controller;
      element.addEventListener("loadedmetadata", () => {
        pendingSeek.current = null;
        seekAndPlay();
      }, { once: true, signal: controller.signal });
      return;
    }

    seekAndPlay();
  }, []);

  useEffect(() => {
    return () => {
      download.current?.abort();
      pendingSeek.current?.abort();
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    };
  }, []);

  useEffect(() => {
    if (loadState.status === "loading" && startedFromOverlay.current) loadingStatus.current?.focus();
  }, [loadState.status]);

  useEffect(() => {
    if (loadState.status !== "ready") return;

    if (startedFromOverlay.current) player.current?.focus();
    playFrom(pendingStart.current);
  }, [loadState.status, playFrom]);

  async function load(start: number | null) {
    if (download.current) return;

    const controller = new AbortController();
    download.current = controller;
    pendingStart.current = start;
    startedFromOverlay.current = start === null;
    setProgress(null);
    setLoadState({ status: "loading" });

    try {
      const response = await fetch(video.src, { signal: controller.signal });
      if (!response.ok) throw new Error(`Video request failed (${response.status})`);

      let blob: Blob;
      if (response.body) {
        const total = Number(response.headers.get("Content-Length"));
        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let received = 0;
        let lastPercent: number | null = null;

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            chunks.push(value);
            received += value.byteLength;
            if (Number.isFinite(total) && total > 0) {
              const percent = Math.min(100, Math.floor((received / total) * 100));
              if (percent !== lastPercent) {
                lastPercent = percent;
                setProgress(percent);
              }
            }
          }
        } finally {
          reader.releaseLock();
        }

        blob = new Blob(chunks, { type: "video/mp4" });
      } else {
        blob = await response.blob();
      }

      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      objectUrl.current = url;
      setLoadState({ status: "ready", objectUrl: url });
    } catch {
      download.current = null;
      if (!controller.signal.aborted) setLoadState({ status: "error" });
    }
  }

  function playChapter(start: number) {
    if (loadState.status === "ready") {
      playFrom(start);
    } else if (download.current) {
      pendingStart.current = start;
    } else {
      void load(start);
    }
  }

  const downloadLabel = siteCopy.videoDownloadFile(video.sizeLabel);
  // The caption text grouped under the chapter it falls in, so the transcript reads like the video.
  const transcriptByChapter = video.chapters.map(({ start, label }, index) => {
    const end = video.chapters[index + 1]?.start ?? Infinity;
    // A cue belongs to the chapter its midpoint falls in, so a sentence that leads into a chapter a
    // second before its marker is read under the chapter it introduces.
    const text = (transcript ?? [])
      .filter((cue) => {
        const middle = (cue.start + cue.end) / 2;
        return middle >= start && middle < end;
      })
      .map((cue) => cue.text)
      .join(" ");
    return { start, label, text };
  }).filter(({ text }) => text);

  return (
    <>
      <figure>
        <div
          className="relative overflow-hidden rounded-md border border-border bg-surface"
          style={{ aspectRatio: `${video.width} / ${video.height}` }}
        >
          {loadState.status === "ready" ? (
            <video
              ref={player}
              controls
              playsInline
              preload="auto"
              poster={video.poster}
              src={loadState.objectUrl}
              width={video.width}
              height={video.height}
              aria-label={siteCopy.demoVideoName(title)}
              aria-describedby={captionId}
              className="block size-full bg-surface"
            >
              {video.captions && (
                <track
                  kind="captions"
                  src={video.captions.src}
                  srcLang={video.captions.srclang}
                  label={video.captions.label}
                  default
                />
              )}
            </video>
          ) : (
            <>
              <Image
                unoptimized
                src={video.poster}
                width={video.width}
                height={video.height}
                alt=""
                className="block size-full object-cover"
              />
              <div className="absolute inset-0 grid place-items-center">
                {loadState.status === "idle" && (
                  <button
                    type="button"
                    onClick={() => void load(null)}
                    aria-label={siteCopy.playDemo(title, video.durationLabel, video.sizeLabel)}
                    className="inline-flex min-h-11 max-w-[90%] items-center gap-2 rounded-md border border-border bg-background/85 px-4 py-2 text-center text-foreground hover:border-primary focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <Play className="size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 wrap-anywhere">
                      {siteCopy.playDemoShort}{" "}
                      <span className="font-mono text-xs">· {video.durationLabel} · {video.sizeLabel}</span>
                    </span>
                  </button>
                )}
                {loadState.status === "loading" && (
                  <div
                    ref={loadingStatus}
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    className="grid min-h-11 max-w-[90%] place-items-center rounded-md border border-border bg-background/85 px-4 py-2 text-center text-foreground"
                  >
                    {siteCopy.videoLoading(progress)}
                  </div>
                )}
                {loadState.status === "error" && (
                  <div className="max-w-[90%] rounded-md border border-border bg-background/85 px-4 pt-2 text-center text-foreground">
                    <p>{siteCopy.videoLoadError}</p>
                    <a
                      href={video.src}
                      download
                      className="inline-flex min-h-11 items-center wrap-anywhere text-primary hover:underline focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {downloadLabel}
                    </a>
                  </div>
                )}
              </div>
              {loadState.status === "loading" && progress !== null && (
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 bg-primary transition-[width] motion-reduce:transition-none"
                  style={{ width: `${progress}%` }}
                />
              )}
            </>
          )}
        </div>
        <figcaption id={captionId} className="mt-2 font-mono text-xs text-muted-foreground">
          <p>
            {video.caption} · {siteCopy.videoRecorded} <time dateTime={video.date}>{formatDate(video.date)}</time> · {video.durationLabel}
          </p>
          <p>{video.captions ? siteCopy.videoCaptionsNote : siteCopy.videoNoCaptions}</p>
          <div className="flex flex-wrap gap-x-5">
            <a
              href={video.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center wrap-anywhere text-primary hover:underline focus-visible:ring-1 focus-visible:ring-ring"
            >
              {siteCopy.videoSource}
            </a>
            <a
              href={video.src}
              download
              className="inline-flex min-h-11 items-center wrap-anywhere text-primary hover:underline focus-visible:ring-1 focus-visible:ring-ring"
            >
              {downloadLabel}
            </a>
          </div>
        </figcaption>
      </figure>
      <h3 className="mt-3 font-bold">{siteCopy.videoChapters}</h3>
      <ol className="divide-y divide-border border-b border-border text-muted-foreground">
        {video.chapters.map(({ start, label }) => (
          <li key={start}>
            <button
              type="button"
              onClick={() => playChapter(start)}
              className="flex min-h-11 w-full items-center gap-3 py-2 text-left hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring"
            >
              <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{formatChapterTime(start)}</span>
              <span className="min-w-0 wrap-anywhere">{label}</span>
            </button>
          </li>
        ))}
      </ol>
      {transcriptByChapter.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-mono text-xs text-primary">
            {siteCopy.videoTranscript}
          </summary>
          <div className="space-y-4 text-muted-foreground">
            {transcriptByChapter.map(({ start, label, text }) => (
              <div key={start}>
                <h4 className="font-bold text-foreground">
                  <span className="mr-2 font-mono text-xs text-muted-foreground">{formatChapterTime(start)}</span>
                  {label}
                </h4>
                <p className="mt-1">{text}</p>
              </div>
            ))}
          </div>
        </details>
      )}
    </>
  );
}
