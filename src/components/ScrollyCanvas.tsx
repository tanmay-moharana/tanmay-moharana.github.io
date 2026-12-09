"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

const CONCURRENCY = 6;
// Same image as frame 0 with the bottom 8% cropped. Shown as a CSS background
// until the canvas can draw, so the hero is visible straight away.
const HERO_POSTER = "/hero-poster.webp";

type FrameSet = { count: number; src: (i: number) => string };

// Full 1280x720 sequence for landscape screens.
const LANDSCAPE: FrameSet = {
    count: 192,
    src: (i) => {
        const paddedIndex = i.toString().padStart(3, "0");
        // Last frame of sequence2 has a different delay in its filename
        const delayStr = i === 191 ? "2.058s" : "0.042s";
        return `/sequence2/frame_${paddedIndex}_delay-${delayStr}.webp`;
    },
};

// Portrait screens only ever show the middle of the frame, so phones get the
// centre 540x720 strip (full resolution) of every second frame: ~1.3 MB
// instead of ~17 MB.
const PORTRAIT: FrameSet = {
    count: 96,
    src: (i) => `/sequence-portrait/f${i.toString().padStart(3, "0")}.webp`,
};
// Widest screen shape (width / cropped height) the portrait strip still covers
const PORTRAIT_MAX_ASPECT = 540 / (720 * 0.92);

// Load order: frame 0, then every 8th frame, then every 4th, then the rest.
// Scrubbing works early at a coarse frame rate and sharpens as frames arrive.
const loadOrder = (count: number) => {
    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [count, 8, 4, 2, 1]) {
        for (let i = 0; i < count; i += step) {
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

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        // Chosen once per visit from the screen shape
        const set = window.innerWidth / window.innerHeight <= PORTRAIT_MAX_ASPECT ? PORTRAIT : LANDSCAPE;
        const FRAME_COUNT = set.count;

        const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
        let cancelled = false;
        let drawn = -1;
        let raf = 0;

        // Closest frame that has finished loading, so the canvas never stays
        // blank while the rest of the sequence is still downloading.
        const nearestLoaded = (target: number) => {
            for (let d = 0; d < FRAME_COUNT; d++) {
                if (frames[target - d]) return target - d;
                if (frames[target + d]) return target + d;
            }
            return -1;
        };

        const draw = (force = false) => {
            const target = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(scrollYProgress.get() * (FRAME_COUNT - 1))));
            const idx = nearestLoaded(target);
            if (idx < 0 || (idx === drawn && !force)) return;
            const img = frames[idx]!;

            // Crop 8% from the bottom of the source image to hide the Veo watermark
            const sWidth = img.naturalWidth;
            const sHeight = img.naturalHeight * 0.92;

            // Object-fit: cover, based on the cropped dimensions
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

        // Size the canvas to its element at device pixel ratio for sharp output
        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(canvas.clientWidth * dpr);
            canvas.height = Math.round(canvas.clientHeight * dpr);
            draw(true);
        };

        // Load frames a few at a time in priority order. A frame that fails to
        // load is skipped; nearestLoaded() fills the gap.
        const queue = loadOrder(FRAME_COUNT);
        const loaders: HTMLImageElement[] = [];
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
            img.src = set.src(i);
            loaders.push(img);
        };
        for (let n = 0; n < CONCURRENCY; n++) loadNext();

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();
        const unsubscribe = scrollYProgress.on("change", scheduleDraw);

        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
            loaders.forEach((img) => {
                img.onload = null;
                img.onerror = null;
            });
            window.removeEventListener("resize", resizeCanvas);
            unsubscribe();
        };
    }, [scrollYProgress]);

    return (
        <div ref={containerRef} className="relative h-[250vh] md:h-[300vh] w-full bg-[#121212]">
            <div
                className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: `url(${HERO_POSTER})` }}
            >
                <canvas ref={canvasRef} className="w-full h-full" />
            </div>
        </div>
    );
}
