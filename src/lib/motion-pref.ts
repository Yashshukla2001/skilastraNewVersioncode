/**
 * Motion preference, in one place.
 *
 * Animations are always on by default, whatever the device's "reduce motion" setting says
 * (many laptops have it on without the owner knowing, which made the site look static).
 * Visitors who are sensitive to motion can still switch it off with "Reduce motion" in the
 * footer; that choice is saved in this browser only.
 */
export const MOTION_OFF_KEY = "sk-motion-off";
export const MOTION_EVENT = "sk-motion-change";

/** True only when the visitor chose "Reduce motion". */
export function reducedNow(): boolean {
  try {
    return localStorage.getItem(MOTION_OFF_KEY) === "1";
  } catch {
    return false;
  }
}

/** Save the choice and reload, so the loader, scenes and effects all start clean. */
export function setMotionOff(off: boolean) {
  try {
    if (off) localStorage.setItem(MOTION_OFF_KEY, "1");
    else {
      localStorage.removeItem(MOTION_OFF_KEY);
      sessionStorage.removeItem("sk-intro-seen");
    }
  } catch {
    /* storage blocked: nothing to save */
  }
  location.reload();
}
