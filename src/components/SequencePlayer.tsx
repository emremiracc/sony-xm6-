"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function SequencePlayer() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll(); // tracks scroll progress of the whole page

    const totalFrames = 240;

    // Transform scroll progress (0 to 1) to frame index (1 to 240)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, totalFrames]);

    const [images, setImages] = useState<HTMLImageElement[]>([]);

    // Preload Images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            // ezgif-frame-001.jpg format
            const fileName = `ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
            img.src = `/images/${fileName}`;
            loadedImages.push(img);
        }
        setImages(loadedImages);

        // Draw the first frame on canvas load
        loadedImages[0].onload = () => {
            if (canvasRef.current) {
                const ctx = canvasRef.current.getContext("2d");
                if (ctx) {
                    drawCover(ctx, loadedImages[0], canvasRef.current);
                }
            }
        };
    }, []);

    // Update canvas on scroll
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const index = Math.min(totalFrames - 1, Math.max(0, Math.floor(latest) - 1));
        if (images[index] && images[index].complete && canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            if (ctx) {
                drawCover(ctx, images[index], canvasRef.current);
            }
        }
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;

                const index = Math.min(totalFrames - 1, Math.max(0, Math.floor(frameIndex.get()) - 1));
                const ctx = canvasRef.current.getContext("2d");
                if (ctx && images[index] && images[index].complete) {
                    drawCover(ctx, images[index], canvasRef.current);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial resize

        return () => window.removeEventListener("resize", handleResize);
    }, [images, frameIndex]);

    // Utility to draw image preserving aspect ratio and covering the background
    const drawCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
        const cw = canvas.width;
        const ch = canvas.height;

        const imgRatio = img.width / img.height;
        const canvasRatio = cw / ch;

        let drawW, drawH, drawX, drawY;

        if (imgRatio > canvasRatio) {
            drawH = ch;
            drawW = img.width * (ch / img.height);
            drawX = (cw - drawW) / 2;
            drawY = 0;
        } else {
            drawW = cw;
            drawH = img.height * (cw / img.width);
            drawX = 0;
            drawY = (ch - drawH) / 2;
        }

        // clear canvas with black
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, cw, ch);

        ctx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    return (
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}
