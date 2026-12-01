"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { ZoomIn, ZoomOut, RotateCcw, Check, X } from "lucide-react";

interface ImageCropperProps {
  src: string;               // data URL or remote URL
  aspectRatio?: number;      // width/height — default 1 (square)
  shape?: "circle" | "square";
  onConfirm: (blob: Blob) => void;
  onCancel: () => void;
}

export function ImageCropper({
  src,
  aspectRatio = 1,
  shape = "circle",
  onConfirm,
  onCancel,
}: ImageCropperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pan state
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const FRAME_SIZE = 240; // px — frame is always 240x240 on canvas

  // Load image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgRef.current = img;
      // Centre image in frame on first load
      setOffset({ x: 0, y: 0 });
      setZoom(1);
      setImgLoaded(true);
    };
    img.onerror = () => {
      // If CORS fails, try without crossOrigin
      const img2 = new Image();
      img2.onload = () => {
        imgRef.current = img2;
        setOffset({ x: 0, y: 0 });
        setZoom(1);
        setImgLoaded(true);
      };
      img2.src = src;
    };
    img.src = src;
  }, [src]);

  // Draw on canvas whenever state changes
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !imgLoaded) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = FRAME_SIZE;
    const H = FRAME_SIZE;
    canvas.width = W;
    canvas.height = H;

    ctx.clearRect(0, 0, W, H);

    // Clip to circle or square
    ctx.save();
    if (shape === "circle") {
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, W / 2, 0, Math.PI * 2);
      ctx.clip();
    } else {
      ctx.beginPath();
      ctx.roundRect(0, 0, W, H, 16);
      ctx.clip();
    }

    // Scale image to cover frame at zoom=1, then apply user zoom
    const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (W - dw) / 2 + offset.x;
    const dy = (H - dh) / 2 + offset.y;

    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();

    // Overlay border
    ctx.save();
    ctx.strokeStyle = "rgba(99,102,241,0.7)";
    ctx.lineWidth = 2;
    if (shape === "circle") {
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, W / 2 - 1, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(1, 1, W - 2, H - 2, 15);
      ctx.stroke();
    }
    ctx.restore();
  }, [imgLoaded, offset, zoom, shape]);

  useEffect(() => {
    draw();
  }, [draw]);

  // Mouse / Touch drag
  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setOffset({
      x: dragStart.current.ox + (e.clientX - dragStart.current.x),
      y: dragStart.current.oy + (e.clientY - dragStart.current.y),
    });
  };

  const onPointerUp = () => setDragging(false);

  // Wheel zoom
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.min(4, Math.max(0.5, z - e.deltaY * 0.001)));
  };

  const handleZoomIn = () => setZoom((z) => Math.min(4, z + 0.15));
  const handleZoomOut = () => setZoom((z) => Math.max(0.5, z - 0.15));
  const handleReset = () => { setZoom(1); setOffset({ x: 0, y: 0 }); };

  // Export cropped blob
  const handleConfirm = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => { if (blob) onConfirm(blob); },
      "image/webp",
      0.92
    );
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-700 shadow-2xl w-full max-w-sm p-6 space-y-5">
        
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
            Ajustar Foto
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-zinc-500">
          Arraste para reposicionar · Scroll ou botões para zoom
        </p>

        {/* Canvas */}
        <div
          ref={containerRef}
          className="relative mx-auto"
          style={{ width: FRAME_SIZE, height: FRAME_SIZE }}
        >
          {!imgLoaded && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
              <span className="text-xs text-zinc-400">Carregando…</span>
            </div>
          )}
          <canvas
            ref={canvasRef}
            width={FRAME_SIZE}
            height={FRAME_SIZE}
            className={`${shape === "circle" ? "rounded-full" : "rounded-2xl"} cursor-grab ${dragging ? "cursor-grabbing" : ""} touch-none`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
          />
        </div>

        {/* Zoom slider + buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <input
            type="range"
            min={50}
            max={400}
            value={Math.round(zoom * 100)}
            onChange={(e) => setZoom(Number(e.target.value) / 100)}
            className="flex-1 h-1.5 rounded-full accent-blue-600"
          />
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Resetar posição e zoom"
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!imgLoaded}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm shadow-blue-600/20 disabled:opacity-50"
          >
            <Check className="w-3.5 h-3.5" />
            Usar esta foto
          </button>
        </div>
      </div>
    </div>
  );
}
