import { useEffect, useState } from "react";

const CACHE_KEY = "skyfall:github:stars";
const CACHE_TTL = 4 * 60 * 60 * 1000;

const SHIELDS_API = "https://img.shields.io/github/stars/Nighty3098/SkyFall.json";
const UNGH_API = "https://ungh.cc/repos/Nighty3098/SkyFall";
const GITHUB_API = "https://api.github.com/repos/Nighty3098/SkyFall";

export interface GithubRepo {
  stargazers_count: number;
}

type StarsCache = { count: number; at: number };

function readCache(): StarsCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw) as StarsCache;
    if (typeof cached.count !== "number" || typeof cached.at !== "number") {
      return null;
    }
    return cached;
  } catch {
    return null;
  }
}

function writeCache(count: number) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ count, at: Date.now() }));
  } catch {
    /* storage unavailable */
  }
}

function parseCount(value: string): number | null {
  const normalized = value.trim().replace(/,/g, "").toLowerCase();
  const match = normalized.match(/^(\d+(?:\.\d+)?)([km])?$/);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return null;
  if (match[2] === "k") return Math.round(amount * 1_000);
  if (match[2] === "m") return Math.round(amount * 1_000_000);
  return Math.round(amount);
}

function extractStars(data: unknown): number | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const repo =
    record.repo && typeof record.repo === "object"
      ? (record.repo as Record<string, unknown>)
      : null;

  for (const candidate of [
    record.value,
    record.message,
    record.stargazers_count,
    repo?.stars,
  ]) {
    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      return Math.round(candidate);
    }
    if (typeof candidate === "string") {
      const parsed = parseCount(candidate);
      if (parsed !== null) return parsed;
    }
  }
  return null;
}

async function fetchStarsFrom(url: string): Promise<number | null> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) return null;
  return extractStars(await response.json());
}

async function fetchStars(): Promise<number | null> {
  for (const url of [SHIELDS_API, UNGH_API, GITHUB_API]) {
    try {
      const stars = await fetchStarsFrom(url);
      if (stars !== null) return stars;
    } catch {
      /* try the next source */
    }
  }
  return null;
}

let inFlight: Promise<number | null> | null = null;

function loadStars(): Promise<number | null> {
  if (!inFlight) {
    inFlight = fetchStars().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

/** Live star count for the SkyFall repository, cached for four hours. */
export function useGithubStars(): number | null {
  const [stars, setStars] = useState<number | null>(
    () => readCache()?.count ?? null,
  );

  useEffect(() => {
    const cached = readCache();
    if (cached && Date.now() - cached.at < CACHE_TTL) return;

    let cancelled = false;
    loadStars().then((count) => {
      if (cancelled || count === null) return;
      setStars(count);
      writeCache(count);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return stars;
}

export default fetchStars;
