"use client";

import { useEffect, useRef } from "react";

/** Fixed grid, blue glows, cursor glow and the progress line at the top. */
export function Backdrop() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? Math.min(1, scrollY / max) : 0;
        document.documentElement.style.setProperty("--p", p.toFixed(4));
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !glow.current) return;
      glow.current.style.opacity = "1";
      glow.current.style.transform = `translate(${event.clientX - 300}px, ${event.clientY - 300}px)`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden contain-strict">
        <div className="grid-lines absolute inset-[-20%] opacity-[0.045]" style={{ transform: "translateY(calc(var(--p) * 10%))" }} />
        <div
          className="absolute top-[20%] -left-[20%] size-[70vw] max-h-[900px] max-w-[900px] rounded-full bg-[radial-gradient(closest-side,rgb(25_118_210/0.16),transparent)]"
          style={{ transform: "translateY(calc(var(--p) * -60%))" }}
        />
        <div
          className="absolute top-[60%] -right-[20%] size-[60vw] max-h-[820px] max-w-[820px] rounded-full bg-[radial-gradient(closest-side,rgb(66_165_245/0.11),transparent)]"
          style={{ transform: "translateY(calc(var(--p) * -110%))" }}
        />
        <div
          className="absolute top-[85%] left-[20%] size-[55vw] max-h-[760px] max-w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(13_71_161/0.2),transparent)]"
          style={{ transform: "translateY(calc(var(--p) * -130%))" }}
        />
        <div
          ref={glow}
          className="absolute top-0 left-0 size-[600px] rounded-full bg-[radial-gradient(closest-side,rgb(25_118_210/0.16),rgb(66_165_245/0.06)_45%,transparent)] opacity-0 transition-[transform,opacity] duration-500 ease-out"
        />
      </div>
      <div className="fixed inset-x-0 top-0 z-60 h-[3px] origin-left [background:var(--brand-gradient)]" style={{ transform: "scaleX(var(--p))" }} />
    </div>
  );
}
