"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { Icon } from "./ui";

const jobSheet = ["Collected", "Loaded", "On the road"];

/** The van and floating items, tilting towards the cursor. */
export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !stage.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty("--x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    stage.current.style.setProperty("--y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  function reset() {
    stage.current?.style.setProperty("--x", "0");
    stage.current?.style.setProperty("--y", "0");
  }

  const layer = (depth: number) => ({
    transform: `translate(calc(var(--x, 0) * ${depth}px), calc(var(--y, 0) * ${depth}px))`,
  });
  const ease = "transition-transform duration-500 ease-out motion-reduce:transform-none!";

  return (
    <div onPointerMove={tilt} onPointerLeave={reset} className="relative perspective-[1200px]">
      <div
        ref={stage}
        className="relative aspect-[1.12] transition-transform duration-500 ease-out motion-reduce:transform-none!"
        style={{ transform: "rotateY(calc(var(--x, 0) * 10deg)) rotateX(calc(var(--y, 0) * -8deg))" }}
      >
        <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgb(25_118_210/0.5),rgb(13_71_161/0.16)_55%,transparent)]" />
        <div className="absolute inset-x-[4%] top-[14%] bottom-[14%] -rotate-3">
          <div className="panel cut cut-lg size-full [--edge:#1d3e66] [--fill:linear-gradient(160deg,#081527,#030509_70%)]">
            <div className="grid-lines absolute inset-0 opacity-[0.07]" />
          </div>
        </div>
        <div className="absolute bottom-[13%] left-[12%] h-[16%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(25_118_210/0.7),transparent)] blur-md" />

        <div className={`absolute -left-[9%] -right-[3%] top-[5%] ${ease}`} style={layer(-34)}>
          <Image
            src="/images/van.webp"
            alt="Grand House Removals van"
            width={1400}
            height={1000}
            priority
            sizes="(min-width: 1024px) 55vw, 105vw"
            className="h-auto w-full"
          />
        </div>

        <div className={`absolute bottom-0 left-[-3%] w-[37%] ${ease}`} style={layer(-80)}>
          <Image src="/images/sofa.webp" alt="" width={800} height={600} priority className="h-auto w-full animate-[float_7s_ease-in-out_infinite]" />
        </div>
        <div className={`absolute top-[1%] left-[7%] w-[22%] ${ease}`} style={layer(60)}>
          <Image src="/images/box.webp" alt="" width={500} height={440} priority className="h-auto w-full -rotate-12 animate-[float_6s_ease-in-out_-2s_infinite]" />
        </div>

        <div className={`absolute top-[5%] right-[2%] ${ease}`} style={layer(48)}>
          <p className="panel cut cut-sm label flex rotate-2 items-center gap-3 px-4 py-3 text-white [--edge:#3a4250]">
            <span className="relative size-2.5 rounded-full bg-emerald-400">
              <span className="absolute inset-0 animate-[ping-soft_2s_ease-out_infinite] rounded-full bg-emerald-400" />
            </span>
            Moves across the UK
          </p>
        </div>

        <div className={`absolute right-[13%] -bottom-[9%] max-sm:hidden ${ease}`} style={layer(90)} aria-hidden="true">
          <div className="panel cut w-52 -rotate-2 px-5 py-4 [--edge:var(--brand-gradient)]">
            <p className="label text-brand">Your move</p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              {jobSheet.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-white">
                  <span className="cut grid size-5 place-items-center [--c:5px] [background:var(--button-gradient)]">
                    <Icon name="check" className="size-3" />
                  </span>
                  {item}
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-dim">
                <span className="size-5 border border-dashed border-dim" />
                Delivered
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
