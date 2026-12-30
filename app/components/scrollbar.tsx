"use client";

import { useEffect, useRef, type PointerEvent } from "react";

const MIN_THUMB = 72;

/** Themed scroll bar for mouse users. The browser's own bar stays wherever this one is not shown. */
export function Scrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const grab = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const draw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!track.current || !thumb.current || !label.current) return;
        const max = root.scrollHeight - innerHeight;
        track.current.style.visibility = max > 0 ? "visible" : "hidden";
        if (max <= 0) return;
        const height = Math.max(MIN_THUMB, (innerHeight / root.scrollHeight) * innerHeight);
        const progress = Math.min(1, Math.max(0, scrollY / max));
        thumb.current.style.height = `${height}px`;
        thumb.current.style.transform = `translateY(${progress * (innerHeight - height)}px)`;
        label.current.textContent = `${Math.round(progress * 100)}%`;
      });
    };
    root.classList.add("custom-scrollbar");
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(document.body);
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", draw);
      removeEventListener("resize", draw);
      root.classList.remove("custom-scrollbar");
    };
  }, []);

  function moveTo(pointerY: number) {
    const height = thumb.current?.offsetHeight ?? 0;
    const progress = (pointerY - (grab.current ?? 0)) / (innerHeight - height);
    scrollTo({ top: progress * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" });
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !thumb.current) return;
    event.preventDefault();
    const box = thumb.current.getBoundingClientRect();
    const onThumb = event.clientY >= box.top && event.clientY <= box.bottom;
    // Grab the thumb where it was pressed, or bring its middle to a click on the track.
    grab.current = onThumb ? event.clientY - box.top : box.height / 2;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "";
    if (!onThumb) moveTo(event.clientY);
  }

  function stop(event: PointerEvent<HTMLDivElement>) {
    grab.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <div
      ref={track}
      aria-hidden="true"
      onPointerDown={start}
      onPointerMove={(event) => grab.current !== null && moveTo(event.clientY)}
      onPointerUp={stop}
      onPointerCancel={stop}
      className="scrollbar group fixed inset-y-0 right-0 z-60 w-4 touch-none select-none"
    >
      <span className="absolute inset-y-0 right-[7px] w-px bg-[repeating-linear-gradient(to_bottom,#42a5f566_0_10px,transparent_10px_20px)]" />
      <div
        ref={thumb}
        className="absolute top-0 right-[3px] w-[9px] transition-[width] duration-200 group-hover:w-3 group-data-dragging:w-3"
      >
        <span className="cut absolute inset-0 [--c:6px] [background:linear-gradient(180deg,var(--blue),var(--blue-mid)_55%,var(--blue-deep))] group-data-dragging:brightness-125" />
        <span className="absolute inset-x-[2px] top-1/2 h-[11px] -translate-y-1/2 bg-[repeating-linear-gradient(to_bottom,#fff_0_1px,transparent_1px_5px)]" />
        <span
          ref={label}
          className="cut absolute top-1/2 right-full mr-2.5 -translate-y-1/2 bg-brand-mid px-3 py-1.5 font-mono text-xs font-semibold text-white opacity-0 transition-opacity [--c:6px] group-hover:opacity-100 group-data-dragging:opacity-100"
        >
          0%
        </span>
      </div>
    </div>
  );
}
