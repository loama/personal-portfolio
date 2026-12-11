export const SOUNDTRACK_PLAY_EVENT = "soundtrack:play";

/** Starts the page's soundtrack from any control, such as an enter screen or a listen button. */
export function playSoundtrack() {
  window.dispatchEvent(new Event(SOUNDTRACK_PLAY_EVENT));
}
