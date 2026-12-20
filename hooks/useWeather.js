"use client";

import { useEffect, useState } from "react";

let weatherPromise = null;

export function loadWeather() {
  if (!weatherPromise) {
    weatherPromise = fetch("/api/weather")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => (json && json.emoji ? json : null))
      .catch(() => null)
      .then((w) => {
        if (!w) weatherPromise = null; // failed: allow a retry on the next call
        return w;
      });
  }
  return weatherPromise;
}

export default function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    loadWeather().then((w) => {
      if (cancelled) return;
      setWeather(w);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { weather, loading };
}