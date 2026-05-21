"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function DeveloperIllustration() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-white/5 animate-pulse" />
      </div>
    );
  }

  const isDark = theme === "dark";
  const strokeColor = isDark ? "#9ca3af" : "#4b5563";
  const fillColor = isDark ? "transparent" : "transparent";
  const bgCircles = isDark ? "#374151" : "#e5e7eb";

  return (
    <svg
      viewBox="0 0 900 1100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background decorative circles */}
      <circle cx="150" cy="150" r="100" fill={bgCircles} opacity="0.15" />
      <circle cx="750" cy="200" r="120" fill={bgCircles} opacity="0.12" />
      <circle cx="200" cy="900" r="110" fill={bgCircles} opacity="0.13" />
      <circle cx="700" cy="950" r="130" fill={bgCircles} opacity="0.14" />
      <circle cx="800" cy="500" r="90" fill={bgCircles} opacity="0.11" />
      <circle cx="100" cy="500" r="95" fill={bgCircles} opacity="0.12" />

      <g transform="translate(450, 550)">
        {/* Desk */}
        <g transform="translate(0, 180)">
          {/* Desk top */}
          <rect
            x="-350"
            y="0"
            width="700"
            height="15"
            rx="3"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          {/* Desk drawer detail */}
          <rect
            x="-320"
            y="8"
            width="80"
            height="5"
            rx="1"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <rect
            x="240"
            y="8"
            width="80"
            height="5"
            rx="1"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          
          {/* Desk legs */}
          <line x1="-300" y1="15" x2="-320" y2="120" stroke={strokeColor} strokeWidth="2.5" />
          <line x1="-280" y1="15" x2="-300" y2="120" stroke={strokeColor} strokeWidth="2.5" />
          <line x1="300" y1="15" x2="320" y2="120" stroke={strokeColor} strokeWidth="2.5" />
          <line x1="280" y1="15" x2="300" y2="120" stroke={strokeColor} strokeWidth="2.5" />
          
          {/* Leg cross bars */}
          <line x1="-320" y1="120" x2="-300" y2="120" stroke={strokeColor} strokeWidth="2.5" />
          <line x1="300" y1="120" x2="320" y2="120" stroke={strokeColor} strokeWidth="2.5" />
        </g>

        {/* Desk Lamp - Left side */}
        <g transform="translate(-280, 80)">
          {/* Base */}
          <ellipse cx="0" cy="100" rx="30" ry="10" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <rect x="-12" y="85" width="24" height="15" rx="2" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          
          {/* Lamp arm segments */}
          <line x1="0" y1="85" x2="25" y2="35" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
          <circle cx="25" cy="35" r="6" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <line x1="25" y1="35" x2="70" y2="-10" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="-10" r="6" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          
          {/* Lamp shade */}
          <path
            d="M 70 -10 L 110 -35 L 115 -25 L 115 5 L 110 15 Z"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Laptop */}
        <g transform="translate(0, 120)">
          {/* Laptop base/keyboard */}
          <path
            d="M -100 60 L -110 75 L 110 75 L 100 60 Z"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          {/* Keyboard details */}
          <line x1="-90" y1="67" x2="-70" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          <line x1="-65" y1="67" x2="-45" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          <line x1="-40" y1="67" x2="-20" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          <line x1="20" y1="67" x2="40" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          <line x1="45" y1="67" x2="65" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          <line x1="70" y1="67" x2="90" y2="67" stroke={strokeColor} strokeWidth="1.5" opacity="0.5" />
          
          {/* Laptop screen */}
          <rect
            x="-95"
            y="-50"
            width="190"
            height="110"
            rx="4"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="3"
          />
          {/* Screen bezel */}
          <rect
            x="-85"
            y="-40"
            width="170"
            height="90"
            rx="2"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2"
          />
          
          {/* Apple logo on screen */}
          <g transform="translate(0, 5)">
            <path
              d="M 5 -15 Q 8 -18, 10 -15 Q 12 -12, 10 -8 Q 15 -8, 18 -5 Q 20 0, 18 5 Q 15 10, 10 10 Q 5 10, 0 10 Q -5 10, -10 10 Q -15 10, -18 5 Q -20 0, -18 -5 Q -15 -8, -10 -8 Q -12 -12, -10 -15 Q -8 -18, -5 -15"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="1.5"
              opacity="0.3"
            />
          </g>
        </g>

        {/* Person */}
        <g transform="translate(0, -100)">
          {/* Head */}
          <circle cx="0" cy="0" r="45" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          
          {/* Hair */}
          <path
            d="M -30 -10 Q -35 -25, -28 -38 Q -20 -45, -10 -45 Q 0 -47, 10 -45 Q 20 -45, 28 -38 Q 35 -25, 30 -10"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          {/* Hair strands detail */}
          <path d="M -15 -42 Q -10 -46, -5 -43" stroke={strokeColor} strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M 0 -45 Q 3 -48, 8 -44" stroke={strokeColor} strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M 15 -42 Q 18 -45, 22 -40" stroke={strokeColor} strokeWidth="1.5" fill="none" opacity="0.6" />
          
          {/* Eyes */}
          <ellipse cx="-12" cy="-5" rx="3" ry="4" fill={strokeColor} />
          <ellipse cx="12" cy="-5" rx="3" ry="4" fill={strokeColor} />
          
          {/* Eyebrows */}
          <path d="M -20 -15 Q -12 -17, -5 -15" stroke={strokeColor} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 5 -15 Q 12 -17, 20 -15" stroke={strokeColor} strokeWidth="2" fill="none" strokeLinecap="round" />
          
          {/* Nose */}
          <path d="M 0 -5 L 2 5 Q 2 8, 0 8" stroke={strokeColor} strokeWidth="1.5" fill="none" />
          
          {/* Mouth - slight smile */}
          <path d="M -10 18 Q 0 23, 10 18" stroke={strokeColor} strokeWidth="2" fill="none" strokeLinecap="round" />
          
          {/* Neck */}
          <path
            d="M -15 40 L -12 60 L 12 60 L 15 40"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          
          {/* Torso/T-shirt */}
          <path
            d="M -12 60 L -50 75 L -55 180 L -45 220 L 45 220 L 55 180 L 50 75 L 12 60 Z"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="2.5"
          />
          
          {/* T-shirt collar */}
          <path
            d="M -12 60 Q 0 68, 12 60"
            stroke={strokeColor}
            strokeWidth="2"
            fill="none"
          />
          {/* Shirt wrinkle details */}
          <line x1="-20" y1="100" x2="-15" y2="130" stroke={strokeColor} strokeWidth="1.5" opacity="0.3" />
          <line x1="20" y1="100" x2="15" y2="130" stroke={strokeColor} strokeWidth="1.5" opacity="0.3" />
          
          {/* Left arm */}
          <path
            d="M -50 75 Q -75 90, -80 130 L -75 180 L -65 210"
            stroke={strokeColor}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left hand */}
          <ellipse cx="-65" cy="218" rx="14" ry="10" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <line x1="-72" y1="218" x2="-58" y2="218" stroke={strokeColor} strokeWidth="1" opacity="0.4" />
          
          {/* Right arm */}
          <path
            d="M 50 75 Q 75 90, 80 130 L 75 180 L 65 210"
            stroke={strokeColor}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right hand */}
          <ellipse cx="65" cy="218" rx="14" ry="10" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <line x1="58" y1="218" x2="72" y2="218" stroke={strokeColor} strokeWidth="1" opacity="0.4" />
          
          {/* Lower body - sitting position */}
          {/* Left leg */}
          <path
            d="M -35 220 L -45 260 L -50 310 L -48 350"
            stroke={strokeColor}
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
          />
          {/* Right leg */}
          <path
            d="M 35 220 L 45 260 L 50 310 L 48 350"
            stroke={strokeColor}
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Shoes */}
          {/* Left shoe */}
          <ellipse cx="-48" cy="360" rx="28" ry="14" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <path d="M -65 360 Q -48 355, -30 360" stroke={strokeColor} strokeWidth="1.5" fill="none" opacity="0.5" />
          <line x1="-55" y1="357" x2="-50" y2="357" stroke={strokeColor} strokeWidth="1.2" opacity="0.5" />
          <line x1="-55" y1="363" x2="-50" y2="363" stroke={strokeColor} strokeWidth="1.2" opacity="0.5" />
          
          {/* Right shoe */}
          <ellipse cx="48" cy="360" rx="28" ry="14" fill={fillColor} stroke={strokeColor} strokeWidth="2.5" />
          <path d="M 30 360 Q 48 355, 65 360" stroke={strokeColor} strokeWidth="1.5" fill="none" opacity="0.5" />
          <line x1="50" y1="357" x2="55" y2="357" stroke={strokeColor} strokeWidth="1.2" opacity="0.5" />
          <line x1="50" y1="363" x2="55" y2="363" stroke={strokeColor} strokeWidth="1.2" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
