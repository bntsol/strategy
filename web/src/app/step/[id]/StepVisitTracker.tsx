"use client";

import { useEffect } from "react";
import { useProgressContext } from "@/providers/ProgressProvider";

export default function StepVisitTracker({ step }: { step: number }) {
  const { setLastVisited } = useProgressContext();

  useEffect(() => {
    setLastVisited(step);
  }, [step, setLastVisited]);

  return null;
}
