"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 192; // Total 192 frames in sequence2
const CONCURRENCY = 6;
// Same image as frame 0 with the bottom 8% cropped. Shown as a CSS background
// until the canvas can draw, so the hero is visible straight away.
const HERO_POSTER = "/hero-poster.webp";

const frameSrc = (i: number) => {
    const paddedIndex = i.toString().padStart(3, "0");
    // Handle specific sequence2 filenames (last frame has different delay)
    const delayStr = i === FRAME_COUNT - 1 ? "2.058s" : "0.042s";
    return `/sequence2/frame_${paddedIndex}_delay-${delayStr}.webp`;
};

// Load order: frame 0, then every 8th frame, then every 4th, then the rest.
// Scrubbing works early at a coarse frame rate and sharpens as frames arrive.
const loadOrder = () => {
    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [FRAME_COUNT, 8, 4, 2, 1]) {
        for (let i = 0; i < FRAME_COUNT; i += step) {
            if (!seen.has(i)) {
                seen.add(i);
                order.push(i);
            }
        }
    }
    return order;
};

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
        let cancelled = false;
        let drawn = -1;
        let raf = 0;

        // Nearest frame that has finished loading
        const nearestLoaded = (target: number) => {
            for (let d = 0; d < FRAME_COUNT; d++) {
                if (frames[target - d]) return target - d;
                if (frames[target + d]) return target + d;
            }
            return -1;
        };

        const draw = (force = false) => {
            const idx = nearestLoaded(Math.round(frameIndex.get()));
            if (idx < 0 || (idx === drawn && !force)) return;
            const img = frames[idx]!;

            // Crop 8% from the bottom of the source image to hide the Veo watermark
            const sWidth = img.width;
            const sHeight = img.height * 0.92;

            // Object-fit: cover logic based on the cropped dimensions
            const scale = Math.max(canvas.width / sWidth, canvas.height / sHeight);
            const x = canvas.width / 2 - (sWidth / 2) * scale;
            const y = canvas.height / 2 - (sHeight / 2) * scale;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, sWidth, sHeight, x, y, sWidth * scale, sHeight * scale);
            drawn = idx;
        };

        const scheduleDraw = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => draw());
        };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            draw(true);
        };

        // Load frames a few at a time in priority order
        const queue = loadOrder();
        const loadNext = () => {
            const i = queue.shift();
            if (i === undefined || cancelled) return;
            const img = new Image();
            img.decoding = "async";
            img.onload = () => {
                if (cancelled) return;
                frames[i] = img;
                scheduleDraw();
                loadNext();
            };
            img.onerror = loadNext;
            img.src = frameSrc(i);
        };
        for (let n = 0; n < CONCURRENCY; n++) loadNext();

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();
        const unsubscribe = frameIndex.on("change", scheduleDraw);

        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resizeCanvas);
            unsubscribe();
        };
    }, [frameIndex]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
            <div
                className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: `url(${HERO_POSTER})` }}
            >
                <canvas ref={canvasRef} className="w-full h-full" />
            </div>
        </div>
    );
}
