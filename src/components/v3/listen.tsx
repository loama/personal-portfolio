"use client";

import { playSoundtrack } from "@/lib/soundtrack";

export function Listen({ label }: { label: string }) {
  return <button type="button" className="v3-listen" onClick={playSoundtrack}>{label}</button>;
}
