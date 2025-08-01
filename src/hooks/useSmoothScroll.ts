import { useEffect } from "react";

export const useSmoothScroll = () => {
  useEffect(() => {
    // Disable default scroll
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Enable wheel events for custom scrolling
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("customscroll", {
          detail: { deltaY: e.deltaY },
        })
      );
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);
};
