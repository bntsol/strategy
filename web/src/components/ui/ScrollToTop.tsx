"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-lg
        bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
        text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700
        transition-colors"
      aria-label="맨 위로"
    >
      <ArrowUp size={20} />
    </button>
  );
}
