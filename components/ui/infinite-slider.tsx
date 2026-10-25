"use client";

import { cn } from "@/lib/utils";
import {
  useMotionValue,
  useReducedMotion,
  animate,
  motion,
} from "motion/react";
import { useState, useEffect } from "react";
import useMeasure from "react-use-measure";
import { Button } from "./button";
import { Pause, Play } from "lucide-react";

export type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  direction?: "horizontal" | "vertical";
  reverse?: boolean;
  className?: string;
  galleryLabel: string;
  pauseLabel: string;
  resumeLabel: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 100,
  speedOnHover,
  direction = "horizontal",
  reverse = false,
  className,
  galleryLabel,
  pauseLabel,
  resumeLabel,
}: InfiniteSliderProps) {
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useReducedMotion();
  const currentSpeed = hovering && speedOnHover ? speedOnHover : speed;
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);

  useEffect(() => {
    if (reducedMotion) {
      translation.set(0);
      return;
    }
    const distance = (direction === "horizontal" ? width : height) + gap;
    if (paused || distance <= gap || currentSpeed <= 0) return;
    const start = reverse ? -distance : 0;
    const end = reverse ? 0 : -distance;
    const current = Math.min(0, Math.max(-distance, translation.get()));
    let loop: ReturnType<typeof animate> | undefined;
    const initial = animate(translation, [current, end], {
      ease: "linear",
      duration: Math.abs(end - current) / currentSpeed,
      onComplete: () => {
        loop = animate(translation, [start, end], {
          ease: "linear",
          duration: distance / currentSpeed,
          repeat: Infinity,
        });
      },
    });
    return () => {
      initial.stop();
      loop?.stop();
    };
  }, [
    paused,
    reducedMotion,
    currentSpeed,
    direction,
    width,
    height,
    gap,
    reverse,
    translation,
  ]);

  return (
    <div className={className}>
      <div
        role="region"
        aria-label={galleryLabel}
        tabIndex={reducedMotion ? 0 : undefined}
        className={cn(
          "focus-visible:outline-ring overflow-hidden focus-visible:outline-2 motion-reduce:overflow-x-auto motion-reduce:pb-4",
        )}
      >
        <motion.div
          className="flex w-max"
          style={{
            ...(direction === "horizontal"
              ? { x: translation }
              : { y: translation }),
            gap,
            flexDirection: direction === "horizontal" ? "row" : "column",
          }}
          onHoverStart={() => setHovering(true)}
          onHoverEnd={() => setHovering(false)}
        >
          <div
            ref={ref}
            className="flex shrink-0"
            style={{
              gap,
              flexDirection: direction === "horizontal" ? "row" : "column",
            }}
          >
            {children}
          </div>
          <div
            aria-hidden="true"
            inert
            className="flex shrink-0 motion-reduce:hidden"
            style={{
              gap,
              flexDirection: direction === "horizontal" ? "row" : "column",
            }}
          >
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
