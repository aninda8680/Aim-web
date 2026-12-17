"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { usePreferences } from "@/context/PreferencesContext";

interface AimDeviceEyesProps {
  alt: string;
  gazeTarget?: "idle" | "cta-top" | "cta-bottom";
}

const SCREENS = [
  { id: "left", left: "33.2%", top: "20.8%", width: "13.8%", height: "5.2%" },
  { id: "right", left: "55.1%", top: "20.9%", width: "13.3%", height: "5.2%" },
];

export function AimDeviceEyes({ alt, gazeTarget = "idle" }: AimDeviceEyesProps) {
  const { hydrated } = usePreferences();
  const motionPref = useReducedMotion();
  const reduced = hydrated && motionPref;

  const wrapRef = useRef<HTMLDivElement>(null);
  const [happy, setHappy] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const happyTimerRef = useRef<number | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const eyeX = useSpring(rawX, { stiffness: 260, damping: 24 });
  const eyeY = useSpring(rawY, { stiffness: 260, damping: 24 });

  // Bias gaze toward hovered/focused CTA button
  useEffect(() => {
    if (reduced) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const desktopRow = typeof window !== "undefined" && window.innerWidth > 1050;
    if (gazeTarget === "cta-top") {
      rawX.set(desktopRow ? -7.5 : 0);
      rawY.set(desktopRow ? -0.5 : -3.2);
    } else if (gazeTarget === "cta-bottom") {
      rawX.set(desktopRow ? -7.5 : 0);
      rawY.set(desktopRow ? 2.6 : -2.8);
    }
  }, [gazeTarget, rawX, rawY, reduced]);

  // Smooth pointer tracking relative to the device center
  useEffect(() => {
    if (reduced) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !wrapRef.current || gazeTarget !== "idle") return;
      const rect = wrapRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.24;
      const dx = (e.clientX - cx) / Math.max(260, window.innerWidth * 0.45);
      const dy = (e.clientY - cy) / Math.max(220, window.innerHeight * 0.45);
      const clampedX = Math.max(-1, Math.min(1, dx));
      const clampedY = Math.max(-1, Math.min(1, dy));
      rawX.set(clampedX * 7.5);
      rawY.set(clampedY * 3.2);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [gazeTarget, rawX, rawY, reduced]);

  // Subtle organic OLED blink cycle
  useEffect(() => {
    if (reduced) return;
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setBlinking(true);
      blinkTimeout = window.setTimeout(() => setBlinking(false), 140);
    }, 4200);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [reduced]);

  useEffect(() => {
    return () => {
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
    };
  }, []);

  const triggerHappy = () => {
    if (reduced) return;
    setHappy(true);
    if (happyTimerRef.current !== null) {
      window.clearTimeout(happyTimerRef.current);
    }
    happyTimerRef.current = window.setTimeout(() => {
      setHappy(false);
      happyTimerRef.current = null;
    }, 750);
  };

  return (
    <div
      ref={wrapRef}
      onPointerDown={triggerHappy}
      className="aim-eyes-device"
    >
      <Image
        src="/aim-device-black.webp"
        alt={alt}
        fill
        sizes="(max-width: 700px) 220px, 300px"
        className="object-contain object-bottom select-none"
      />

      {SCREENS.map((scr) => (
        <div
          key={scr.id}
          aria-hidden="true"
          style={{
            left: scr.left,
            top: scr.top,
            width: scr.width,
            height: scr.height,
          }}
          className="aim-oled-bezel"
        >
          <motion.div
            className="aim-oled-track"
            style={reduced ? undefined : { x: eyeX, y: eyeY }}
          >
            {happy ? (
              <svg viewBox="0 0 24 14" className="aim-oled-arc" fill="none">
                <path
                  d="M4 11 C7 3.5, 17 3.5, 20 11"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <motion.span
                className="aim-oled-eye"
                animate={
                  reduced
                    ? undefined
                    : {
                        scaleY: blinking ? 0.12 : gazeTarget !== "idle" ? 1.08 : 1,
                        scaleX: gazeTarget !== "idle" ? 1.05 : 1,
                      }
                }
                transition={{ duration: blinking ? 0.08 : 0.16, ease: "easeOut" }}
              />
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
