"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { FaAws } from "react-icons/fa";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const { personal } = portfolioData;
const BARCODE_HEIGHTS = [
  12, 15, 17, 13, 10, 6, 5, 8, 11, 16, 18, 14, 9, 5, 4, 7,
  12, 14, 16, 11, 8, 4, 6, 7, 11, 15, 17, 13, 7, 4, 5, 8,
];

interface Point {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned: boolean;
}

interface LanyardProps {
  className?: string;
}

const SEGMENTS = 12;
const SEG_LENGTH = 25;
const GRAVITY = 0.8;
const DAMPING = 0.99;
const ITERATIONS = 8;
const CARD_W = 260;

export default function Lanyard({ className = "" }: LanyardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const draggingRef = useRef(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();
  const [cardPos, setCardPos] = useState({ x: 0, y: 0, angle: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const initRope = useCallback((width: number) => {
    const anchorX = width / 2;
    const pts: Point[] = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      pts.push({
        x: anchorX,
        y: i * SEG_LENGTH,
        oldX: anchorX + (i === SEGMENTS ? 0.5 : 0), // tiny nudge for initial swing
        oldY: i * SEG_LENGTH,
        pinned: i === 0,
      });
    }
    pointsRef.current = pts;
  }, []);

  const simulate = useCallback(() => {
    const pts = pointsRef.current;
    for (const p of pts) {
      if (p.pinned) continue;
      const vx = (p.x - p.oldX) * DAMPING;
      const vy = (p.y - p.oldY) * DAMPING;
      p.oldX = p.x;
      p.oldY = p.y;
      p.x += vx;
      p.y += vy + GRAVITY;
    }
    for (let iter = 0; iter < ITERATIONS; iter++) {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist === 0) continue;
        const diff = (SEG_LENGTH - dist) / dist / 2;
        const ox = dx * diff;
        const oy = dy * diff;
        if (!a.pinned) { a.x -= ox; a.y -= oy; }
        if (!b.pinned) { b.x += ox; b.y += oy; }
      }
    }
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pts = pointsRef.current;
    if (pts.length === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rope shadow
    ctx.beginPath();
    ctx.moveTo(pts[0].x + 2, pts[0].y + 2);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x + 2, pts[i].y + 2);
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Rope
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = "#FF9900";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Rope highlight
    ctx.beginPath();
    ctx.moveTo(pts[0].x - 1, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x - 1, pts[i].y);
    ctx.strokeStyle = "rgba(255,200,100,0.3)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Anchor pin
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#475569";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#94a3b8";
    ctx.fill();

    // Metal clip
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const angle = Math.atan2(last.y - prev.y, last.x - prev.x);
    ctx.save();
    ctx.translate(last.x, last.y);
    ctx.rotate(angle - Math.PI / 2);
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.roundRect(-10, -4, 20, 12, 3);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath();
    ctx.roundRect(-7, -1, 14, 3, 1);
    ctx.fill();
    ctx.restore();

    setCardPos({
      x: last.x,
      y: last.y,
      angle: (angle - Math.PI / 2) * (180 / Math.PI),
    });
  }, []);

  const loop = useCallback(() => {
    simulate();
    draw();
    animFrameRef.current = requestAnimationFrame(loop);
  }, [simulate, draw]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      if (pointsRef.current.length === 0) {
        initRope(rect.width);
      } else {
        pointsRef.current[0].x = rect.width / 2;
        pointsRef.current[0].oldX = rect.width / 2;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initRope, loop, prefersReducedMotion]);

  // Pointer handlers on the whole container
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const pts = pointsRef.current;
    if (pts.length === 0) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const last = pts[pts.length - 1];
    const dx = mx - last.x;
    const dy = my - last.y;
    // Hit test: within ~160px of the card endpoint
    if (Math.sqrt(dx * dx + dy * dy) < 160) {
      draggingRef.current = true;
      setIsDragging(true);
      dragOffsetRef.current = { x: dx, y: dy };
      container.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const pts = pointsRef.current;
    const last = pts[pts.length - 1];
    last.x = e.clientX - rect.left - dragOffsetRef.current.x;
    last.y = e.clientY - rect.top - dragOffsetRef.current.y;
    last.oldX = last.x;
    last.oldY = last.y;
  }, []);

  const handlePointerUp = useCallback(() => {
    draggingRef.current = false;
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "none", cursor: isDragging ? "grabbing" : "default" }}
    >
      {/* Canvas for rope */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10" />

      {/* ID Card */}
      <div
        className="absolute z-20 pointer-events-none"
        style={{
          left: cardPos.x - CARD_W / 2,
          top: cardPos.y + 8,
          width: CARD_W,
          transform: `rotate(${Math.max(-15, Math.min(15, cardPos.angle * 0.3))}deg)`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-aws-orange/30 via-amber-500/15 to-slate-600/10 opacity-60 blur-md" aria-hidden="true" />

        <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl">
          <div className="h-2 bg-gradient-to-r from-aws-orange via-amber-500 to-aws-orange" />

          <div className="relative overflow-hidden px-5 pt-5 pb-3">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #FF9900 1px, transparent 1px)", backgroundSize: "16px 16px" }} aria-hidden="true" />

            <div className="relative mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <FaAws className="h-4 w-4 text-aws-orange" aria-hidden="true" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-aws-orange/80">Cloud Engineer</span>
              </div>
              <div className="h-5 w-5 rounded-full border border-slate-600 bg-slate-700/50 p-0.5">
                <div className="h-full w-full rounded-full bg-green-500/80" />
              </div>
            </div>

            <div className="relative mx-auto mb-3 h-24 w-24">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-aws-orange to-amber-600 opacity-50 blur-sm" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-aws-orange/30 bg-slate-950">
                <Image src="/images/profile.jpg" alt={`${personal.name}`} width={96} height={96} className="h-full w-full object-cover" priority />
              </div>
            </div>

            <div className="relative text-center">
              <h3 className="text-base font-bold tracking-tight text-white">{personal.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-aws-orange">{personal.title}</p>
            </div>
          </div>

          <div className="mx-5 border-t border-slate-700/50" />

          <div className="px-5 py-3">
            <div className="flex items-center justify-between text-[9px] text-slate-500">
              <span className="uppercase tracking-wider">AWS Certified</span>
              <span className="font-mono">SA-PRO</span>
            </div>
            <div className="mt-2 flex items-end justify-center gap-[2px]" aria-hidden="true">
              {BARCODE_HEIGHTS.map((h, i) => (
                <div key={i} className="bg-slate-600/40" style={{ width: "2px", height: `${h}px` }} />
              ))}
            </div>
            <p className="mt-1.5 text-center font-mono text-[8px] tracking-widest text-slate-600">ID-2024-AWS-0001</p>
          </div>

          <div
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
            style={{
              background: "linear-gradient(105deg, transparent 40%, rgba(255,153,0,0.06) 45%, rgba(255,200,100,0.1) 50%, rgba(255,153,0,0.06) 55%, transparent 60%)",
              opacity: isHovered ? 1 : 0,
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
