"use client";

import { useEffect, useRef } from "react";

const CLICKABLE = "a, button, summary, label, [role=button]";
const TEXT_FIELD = "input:not([type=checkbox]), textarea";

/** Diamond that trails the pointer. The pointer itself is set in CSS, so it never lags. */
export function CursorTrail() {
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trail.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let frame = 0;
    let seen = false;
    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };

    const step = () => {
      at.x += (target.x - at.x) * 0.2;
      at.y += (target.y - at.y) * 0.2;
      el.style.transform = `translate(${at.x}px, ${at.y}px)`;
      const moving = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) > 0.2;
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!seen) {
        Object.assign(at, target);
        seen = true;
      }
      const under = event.target instanceof Element ? event.target : null;
      el.dataset.state = under?.closest(TEXT_FIELD) ? "hidden" : under?.closest(CLICKABLE) ? "link" : "idle";
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onLeave = () => {
      el.dataset.state = "hidden";
      seen = false;
    };
    const onDown = () => (el.dataset.pressed = "");
    const onUp = () => delete el.dataset.pressed;

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={trail} data-state="hidden" aria-hidden="true" className="cursor-trail pointer-events-none fixed top-0 left-0 z-70">
      <span />
    </div>
  );
}
