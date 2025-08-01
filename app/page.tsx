"use client";

import CanvasContainer from "@/src/components/CanvasContainer";
import ScrollSections from "@/src/components/ScrollSections";
import { useSmoothScroll } from "@/src/hooks/useSmoothScroll";

export default function CarShowcasePage() {
  useSmoothScroll();

  return (
    <div className="relative h-[900px]">
      {" "}
      {/* Match this with maxScroll value */}
      <CanvasContainer />
      <ScrollSections />
    </div>
  );
}
