"use client";

import { useEffect, useState } from "react";
import { notifications } from "@/lib/content";

const INTERVAL_MS = 3000;

/**
 * Three stacked notification cards; every few seconds a new one drops in on
 * top and the others slide back. Slot 3 is the hidden card waiting to enter.
 */
export function NotificationStack() {
  const [tick, setTick] = useState(0);
  const count = notifications.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative mt-6 h-[150px] px-9" aria-live="off">
      {notifications.map((n, i) => {
        const slot = (i + tick) % count;
        return (
          <div
            key={n.title}
            data-slot={Math.min(slot, 3)}
            data-animate={tick > 0}
            aria-hidden={slot !== 0}
            className="notif absolute top-0 right-9 left-9 flex h-[122px] items-center gap-4 rounded-[30px] p-4 shadow-[0_21.563px_43.126px_-21.563px_rgba(27,27,27,0.05),0_0_0_1.797px_rgba(27,27,27,0.05)] backdrop-blur-[10.78px]"
          >
            <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-[#e8f5ff]">
              <img src={n.icon} alt="" width={48} height={48} className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <h3 className="mb-1 truncate text-xl leading-6 font-bold text-[#003421]">{n.title}</h3>
              <p className="truncate text-base leading-5 text-[#4d6b5d]">{n.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
