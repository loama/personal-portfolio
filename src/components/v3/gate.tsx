"use client";

import { useEffect, useRef } from "react";
import { playSoundtrack } from "@/lib/soundtrack";

const ENTERED = "v3-entered";

/** The opening screen. Entering starts the soundtrack; Escape enters without it. Shown once per visit. */
export function Gate({ children, label }: { children: React.ReactNode; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element || document.documentElement.dataset.v3Entered) return;
    element.showModal();
    const cancel = (event: Event) => {
      event.preventDefault();
      leave();
    };
    element.addEventListener("cancel", cancel);
    return () => element.removeEventListener("cancel", cancel);
  }, []);

  /** Returns false when the gate is already on its way out, so repeated presses do nothing. */
  function leave() {
    const element = dialog.current;
    if (!element || element.dataset.leaving !== undefined) return false;
    // Private browsing can refuse storage; the gate then simply shows again next visit.
    try { sessionStorage.setItem(ENTERED, "1"); } catch {}
    element.dataset.leaving = "";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.documentElement.dataset.v3Entered = "1";
      element.close();
    }, reduce ? 0 : 700);
    return true;
  }

  return <>
    <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("${ENTERED}"))document.documentElement.dataset.v3Entered="1"}catch(e){}` }} />
    <noscript><style>{".v3-gate{display:none!important}body{overflow:auto!important}"}</style></noscript>
    <dialog ref={dialog} className="v3-gate" aria-label="Eduardo López">
      {children}
      <button type="button" className="v3-enter" autoFocus onClick={() => {
        if (leave()) playSoundtrack();
      }}>{label}</button>
    </dialog>
  </>;
}
