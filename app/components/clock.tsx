"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", second: "2-digit" });

export function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const timer = setInterval(() => setTime(format.format(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="font-mono text-2xl text-white tabular-nums">{time}</span>;
}
