"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/site";
import { homeCopy } from "@/lib/home-copy";
import { SOUNDTRACK_PLAY_EVENT } from "@/lib/soundtrack";
import "./soundtrack.css";

const SOUNDTRACK = {
  id: "3NgAAoUZPkxL5mpvUI7Rl5",
  url: "https://open.spotify.com/track/3NgAAoUZPkxL5mpvUI7Rl5",
  title: "Parachute",
  artist: "Paul Kalkbrenner",
};
const ORIGIN = "https://open.spotify.com";

type State = "idle" | "loading" | "paused" | "playing";
type EmbedMessage = { type?: string; payload?: { isPaused?: boolean } };

export function Soundtrack({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale].player;
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>("idle");
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const playing = state === "playing";
  const current = useRef(state);

  // The embed speaks the postMessage protocol of Spotify's iframe API, so no Spotify script runs on this origin.
  useEffect(() => {
    function receive(event: MessageEvent<EmbedMessage>) {
      if (event.origin !== ORIGIN || !frame.current || event.source !== frame.current.contentWindow) return;
      if (event.data?.type === "ready" && !ready.current) {
        ready.current = true;
        setState("paused");
        frame.current.contentWindow?.postMessage({ command: "toggle" }, ORIGIN);
      }
      if (event.data?.type === "playback_update" && typeof event.data.payload?.isPaused === "boolean") {
        setState(event.data.payload.isPaused ? "paused" : "playing");
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(() => { current.current = state; }, [state]);

  useEffect(() => {
    function play() {
      if (current.current === "idle") setState("loading");
      else if (current.current === "paused" && ready.current) frame.current?.contentWindow?.postMessage({ command: "toggle" }, ORIGIN);
    }
    window.addEventListener(SOUNDTRACK_PLAY_EVENT, play);
    return () => window.removeEventListener(SOUNDTRACK_PLAY_EVENT, play);
  }, []);

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      // The phone menu popover handles its own Escape.
      if (event.key !== "Escape" || document.querySelector(":popover-open")) return;
      setOpen(false);
      toggle.current?.focus();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);

  useEffect(() => {
    const html = document.documentElement;
    if (playing) html.dataset.soundtrack = "playing";
    else delete html.dataset.soundtrack;
    return () => { delete html.dataset.soundtrack; };
  }, [playing]);

  function press() {
    setOpen(true);
    if (state === "idle") setState("loading");
    else if (ready.current) frame.current?.contentWindow?.postMessage({ command: "toggle" }, ORIGIN);
  }

  return <div className="soundtrack" data-open={open} data-state={state}>
    <button ref={toggle} type="button" className="soundtrack-toggle" onClick={press} aria-controls="soundtrack-panel" aria-expanded={open} aria-label={playing ? copy.pause : copy.open}>
      <span className="soundtrack-bars" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="soundtrack-label" aria-hidden="true"><b>{SOUNDTRACK.title}</b> {SOUNDTRACK.artist}</span>
    </button>
    <section id="soundtrack-panel" className="soundtrack-panel" aria-label={copy.title} hidden={state === "idle"} inert={!open}>
      <div className="soundtrack-head">
        <p><span className="soundtrack-kicker">{copy.title}</span><span className="soundtrack-name">{SOUNDTRACK.title}</span><span className="soundtrack-artist">{SOUNDTRACK.artist}</span></p>
        <button type="button" className="soundtrack-close" onClick={() => { setOpen(false); toggle.current?.focus(); }} aria-label={copy.close}>×</button>
      </div>
      <div className="soundtrack-frame">
        {state !== "idle" && <iframe ref={frame} title={copy.frame} src={`${ORIGIN}/embed/track/${SOUNDTRACK.id}?utm_source=iframe-api`} width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />}
      </div>
      <p className="soundtrack-note">{copy.note} <a href={SOUNDTRACK.url} target="_blank" rel="noopener noreferrer">{copy.spotify}<span aria-hidden="true"> ↗</span></a></p>
    </section>
  </div>;
}
