import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    // Move cursor
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power2.out",
      });
    };

    // Hover enter → change color
    const handleMouseEnter = () => {
      gsap.to(cursor, {
        backgroundColor: "transparent", 
        border:"1px solid transparent",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    // Hover leave → reset color
    const handleMouseLeave = () => {
      gsap.to(cursor, {
        backgroundColor: "#262626", 
        border:"0.5px solid #fff",
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    // Attach listeners
    window.addEventListener("mousemove", moveCursor);

    // Target hoverable elements (buttons, links, etc.)
    const hoverTargets = document.querySelectorAll("a, button, .hover-target");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        backgroundColor: "#262626",
        border: "1px solid #fff",
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
