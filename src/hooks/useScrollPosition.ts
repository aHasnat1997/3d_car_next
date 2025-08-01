/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useEffect, useState } from "react";

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);
  const maxScroll = 900; // Adjust based on your content height

  useEffect(() => {
    const handleCustomScroll = (e: CustomEvent) => {
      setScrollY((prev) => {
        const newScroll = prev + e.detail.deltaY * 0.5;
        return Math.max(0, Math.min(maxScroll, newScroll));
      });
    };

    // @ts-ignore - Custom event type
    window.addEventListener("customscroll", handleCustomScroll);

    return () => {
      // @ts-ignore
      window.removeEventListener("customscroll", handleCustomScroll);
    };
  }, []);

  return scrollY;
};
