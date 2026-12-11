"use client";

import { useSyncExternalStore } from "react";

const RELEASE_TIMESTAMP = new Date("2026-12-18T00:00:00").getTime();

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const SERVER_SNAPSHOT: CountdownParts = {
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
};

let cachedKey = "";
let cachedSnapshot: CountdownParts = SERVER_SNAPSHOT;
let intervalId: number | null = null;
const listeners = new Set<() => void>();

function computeParts(): CountdownParts {
  const diff = Math.max(0, RELEASE_TIMESTAMP - Date.now());
  const days = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
  const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
  const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
  const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  const key = `${days}:${hours}:${minutes}:${seconds}`;

  if (key !== cachedKey) {
    cachedKey = key;
    cachedSnapshot = { days, hours, minutes, seconds };
  }
  return cachedSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (intervalId === null && typeof window !== "undefined") {
    computeParts();
    intervalId = window.setInterval(() => {
      const prevKey = cachedKey;
      computeParts();
      if (cachedKey !== prevKey) {
        listeners.forEach((cb) => cb());
      }
    }, 1000);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId !== null && typeof window !== "undefined") {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getClientSnapshot(): CountdownParts {
  return computeParts();
}

function getServerSnapshot(): CountdownParts {
  return SERVER_SNAPSHOT;
}

/** Subscribes to a synchronized 1-second countdown toward December 18, 2026. */
export function useCountdown(): CountdownParts {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
