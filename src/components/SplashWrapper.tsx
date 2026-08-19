"use client";

import { useState, useCallback } from "react";
import SplashScreen from "./SplashScreen";

export default function SplashWrapper() {
  const [showSplash, setShowSplash] = useState(true);

  const handleComplete = useCallback(() => {
    setTimeout(() => setShowSplash(false), 700);
  }, []);

  if (!showSplash) return null;

  return <SplashScreen onComplete={handleComplete} />;
}
