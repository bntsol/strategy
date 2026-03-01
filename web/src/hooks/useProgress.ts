"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { ProgressState } from "@/lib/types";
import { ALL_STEPS, STORAGE_KEY } from "@/lib/constants";

const DEFAULT_STATE: ProgressState = {
  completedSteps: [],
  lastVisited: null,
  lastUpdated: new Date().toISOString(),
};

function save(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  const markCompleted = useCallback((step: number) => {
    setState((prev) => {
      if (prev.completedSteps.includes(step)) return prev;
      const next: ProgressState = {
        ...prev,
        completedSteps: [...prev.completedSteps, step].sort((a, b) => a - b),
        lastUpdated: new Date().toISOString(),
      };
      save(next);
      return next;
    });
  }, []);

  const toggleCompleted = useCallback((step: number) => {
    setState((prev) => {
      const included = prev.completedSteps.includes(step);
      const next: ProgressState = {
        ...prev,
        completedSteps: included
          ? prev.completedSteps.filter((s) => s !== step)
          : [...prev.completedSteps, step].sort((a, b) => a - b),
        lastUpdated: new Date().toISOString(),
      };
      save(next);
      return next;
    });
  }, []);

  const setLastVisited = useCallback((step: number) => {
    setState((prev) => {
      if (prev.lastVisited === step) return prev;
      const next: ProgressState = {
        ...prev,
        lastVisited: step,
        lastUpdated: new Date().toISOString(),
      };
      save(next);
      return next;
    });
  }, []);

  const isCompleted = useCallback(
    (step: number) => state.completedSteps.includes(step),
    [state.completedSteps]
  );

  const overallProgress = useMemo(
    () => ({
      completed: state.completedSteps.length,
      total: ALL_STEPS.length,
      percentage: Math.round((state.completedSteps.length / ALL_STEPS.length) * 100),
    }),
    [state.completedSteps.length]
  );

  return {
    ...state,
    isLoaded,
    markCompleted,
    toggleCompleted,
    setLastVisited,
    isCompleted,
    overallProgress,
  };
}
