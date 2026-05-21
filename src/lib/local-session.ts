"use client";

import { useSyncExternalStore } from "react";
import { LocalUser } from "./local-auth";

const SESSION_KEY = "system-digital-session";
let cachedRawSession: string | null = null;
let cachedSession: LocalUser | null = null;

function readLocalSession() {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem(SESSION_KEY);

  if (rawSession === cachedRawSession) {
    return cachedSession;
  }

  cachedRawSession = rawSession;

  if (!rawSession) {
    cachedSession = null;
    return cachedSession;
  }

  try {
    cachedSession = JSON.parse(rawSession) as LocalUser;
  } catch {
    cachedSession = null;
    window.localStorage.removeItem(SESSION_KEY);
  }

  return cachedSession;
}

function subscribeToSession(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  queueMicrotask(onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
  };
}

export function useLocalSession() {
  return useSyncExternalStore(subscribeToSession, readLocalSession, () => null);
}
