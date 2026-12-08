"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 192; // Total 192 frames in sequence2

const frameSrc = (i: number) => {
    const paddedIndex = i.toString().padStart(3, "0");
    // Last frame of sequence2 has a different delay in its filename
    const delayStr = i === FRAME_COUNT - 1 ? "2.058s" : "0.042s";
    return `/sequence2/frame_${paddedIndex}_delay-${delayStr}.webp`;
};

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let cancelled = false;
        const images = imagesRef.current;

        // Find the closest frame that has finished loading, so the canvas never
        // stays blank while the rest of the sequence is still downloading.
        const nearestLoaded = (target: number) => {
            for (let d = 0; d < FRAME_COUNT; d++) {
                const before = images[target - d];
                if (before) return before;
                const after = images[target + d];
                if (after) return after;
            }
            return null;
        };

        const renderFrame = (index: number) => {
            const target = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(index)));
            const img = nearestLoaded(target);
            if (!img) return;

            // Crop 8% from the bottom of the source image to hide the Veo watermark
            const sWidth = img.naturalWidth;
            const sHeight = img.naturalHeight * 0.92;

            // Object-fit: cover, based on the cropped dimensions
            const scale = Math.max(canvas.width / sWidth, canvas.height / sHeight);
            const x = canvas.width / 2 - (sWidth / 2) * scale;
            const y = canvas.height / 2 - (sHeight / 2) * scale;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, sWidth, sHeight, x, y, sWidth * scale, sHeight * scale);
        };

        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(canvas.clientWidth * dpr);
            canvas.height = Math.round(canvas.clientHeight * dpr);
            renderFrame(frameIndex.get());
        };

        // Load frames in order (first frame first) and draw as soon as each
        // one arrives, instead of waiting for the whole sequence. A frame that
        // fails to load is skipped rather than blocking the hero forever.
        const loaders: HTMLImageElement[] = [];
        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.decoding = "async";
            img.onload = () => {
                if (cancelled) return;
                images[i] = img;
                const current = Math.round(frameIndex.get());
                // Redraw if this frame is closer to the scroll position than what is shown
                if (Math.abs(i - current) <= 2 || i === 0) renderFrame(frameIndex.get());
            };
            img.onerror = () => {
                /* skip missing frame; nearestLoaded() fills the gap */
            };
            img.src = frameSrc(i);
            loaders.push(img);
        }

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        const unsubscribe = frameIndex.on("change", renderFrame);

        return () => {
            cancelled = true;
            loaders.forEach((img) => {
                img.onload = null;
                img.onerror = null;
            });
            window.removeEventListener("resize", resizeCanvas);
            unsubscribe();
        };
    }, [frameIndex]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
            <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full" />
            </div>
        </div>
    );
}
