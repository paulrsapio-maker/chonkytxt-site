"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Chonkers sprite animations, driven by the 4 poses sliced out of
 * public/chonkers/sprites.png (sit · look · walk · sleep).
 *
 * Everything here respects prefers-reduced-motion: when the user opts out of
 * motion the cat simply holds a single, calm pose — no glancing, bobbing,
 * breathing, or drifting.
 */

const POSE = {
  sit: "/chonkers/pose-sit.png",
  look: "/chonkers/pose-look.png",
  walk: "/chonkers/pose-walk.png",
  sleep: "/chonkers/pose-sleep.png",
} as const;

/* ------------------------------------------------------------------ */
/* Idle: a sitting Chonkers who gently bobs and every few seconds      */
/* glances to the side, then settles back — reads as "alive."          */
/* ------------------------------------------------------------------ */
export function ChonkersIdle({
  className = "",
  heightClass = "h-72 md:h-[26rem]",
}: {
  className?: string;
  heightClass?: string;
}) {
  const reduce = useReducedMotion();
  const [looking, setLooking] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let alive = true;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      // hold the forward sit a while, flick a glance, settle back
      t = setTimeout(() => {
        if (!alive) return;
        setLooking(true);
        t = setTimeout(() => {
          if (!alive) return;
          setLooking(false);
          loop();
        }, 950 + Math.random() * 550);
      }, 3400 + Math.random() * 2400);
    };
    loop();
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [reduce]);

  return (
    <motion.div
      className={`relative flex items-end justify-center ${heightClass} ${className}`}
      animate={reduce ? undefined : { y: [0, -12, 0] }}
      transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
    >
      {/* forward sit — the resting pose, and the accessible label */}
      <img
        src={POSE.sit}
        alt="Chonkers, a pixel-art seal-point ragdoll cat, sitting"
        className={`pixelated h-full w-auto select-none transition-opacity duration-100 ${
          looking ? "opacity-0" : "opacity-100"
        }`}
        draggable={false}
      />
      {/* the glance — decorative duplicate, bottom-anchored so paws stay put */}
      <img
        src={POSE.look}
        alt=""
        aria-hidden="true"
        className={`pixelated absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 select-none transition-opacity duration-100 ${
          looking ? "opacity-100" : "opacity-0"
        }`}
        draggable={false}
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Sleeping: a curled-up Chonkers who slowly breathes, with a faint    */
/* trail of z's drifting up. For end-of-page / footer moments.         */
/* ------------------------------------------------------------------ */
export function ChonkersSleeping({
  className = "",
  zzz = true,
}: {
  className?: string;
  zzz?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative ${className}`}>
      {zzz && !reduce && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 right-0 h-6 w-6 -translate-y-full"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute font-mono text-faint select-none"
              style={{ left: i * 6, fontSize: `${0.7 + i * 0.18}rem` }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: [0, 0.7, 0], y: [4, -10, -16] }}
              transition={{
                duration: 3,
                ease: "easeOut",
                repeat: Infinity,
                delay: i * 0.9,
                times: [0, 0.4, 1],
              }}
            >
              z
            </motion.span>
          ))}
        </div>
      )}
      <motion.img
        src={POSE.sleep}
        alt="Chonkers, the pixel-art cat, curled up asleep"
        className="pixelated h-full w-auto select-none"
        draggable={false}
        style={{ transformOrigin: "bottom center" }}
        animate={reduce ? undefined : { scaleY: [1, 1.05, 1] }}
        transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Walk: Chonkers pads across the width once, the first time the host  */
/* section scrolls into view. A single-frame sprite, so the gait is    */
/* faked with a small bounce + squash. Decorative; skipped entirely    */
/* for reduced-motion. The host element must be `relative` (and ideally */
/* `overflow-hidden` so he enters/exits cleanly off the edges).        */
/* ------------------------------------------------------------------ */
export function ChonkersWalk({
  heightClass = "h-16 md:h-20",
  duration = 9,
  className = "",
}: {
  heightClass?: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // The trigger is this full-width anchor (always on-screen when the section
  // is), NOT the cat itself — the cat starts off the left edge, so using it as
  // the IntersectionObserver target would mean it never registers as "in view."
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -90px 0px" });

  if (reduce) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-3 z-0 h-16 md:h-20 ${className}`}
    >
      <motion.div
        className="absolute bottom-0 left-0"
        initial={{ x: "-18vw" }}
        animate={inView ? { x: "112vw" } : undefined}
        transition={{ duration, ease: "linear" }}
      >
        <motion.img
          src={POSE.walk}
          alt=""
          className={`pixelated w-auto select-none ${heightClass}`}
          draggable={false}
          style={{ transformOrigin: "bottom center" }}
          animate={{ y: [0, -5, 0, -5, 0], scaleY: [1, 0.97, 1, 0.97, 1] }}
          transition={{ duration: 0.62, ease: "easeInOut", repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
}
