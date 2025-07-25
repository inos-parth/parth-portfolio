"use client";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      style={{
        left: pos.x,
        top: pos.y,
        transform: "translate(-50%, -50%)",
      }}
      className="pointer-events-none fixed z-0 w-[400px] h-[400px] rounded-full"
    >
      <div
        className="w-full h-full rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.35) 0%, transparent 70%)",
        }}
      ></div>
    </div>
  );
}
