"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const heroVideos = [
  {
    src: "/videos/hero-1.mp4",
    poster: "/images/hero-1.jpg",
  },
  {
    src: "/videos/hero-2.mp4",
    poster: "/images/hero-2.jpg",
  },
  {
    src: "/videos/hero-3.mp4",
    poster: "/images/hero-3.jpg",
  },
];

const TRANSITION_DURATION = 1.5;
const VIDEO_HOLD_DURATION = 7000;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const advanceSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % heroVideos.length);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    timerRef.current = setInterval(advanceSlide, VIDEO_HOLD_DURATION);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [advanceSlide]);

  // Play/pause videos based on active index
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === activeIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  // Mark loaded once first video can play
  const handleCanPlay = useCallback(() => {
    if (!isLoaded) setIsLoaded(true);
  }, [isLoaded]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Fallback poster image (shows while videos load) */}
      <Image
        src="/images/hero-1.jpg"
        alt="Lush garden in New York City"
        fill
        className="object-cover"
        priority
        quality={85}
      />

      {/* Video layers */}
      {heroVideos.map((video, index) => (
        <AnimatePresence key={video.src}>
          {index === activeIndex && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: TRANSITION_DURATION, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={video.src}
                poster={video.poster}
                muted
                playsInline
                loop
                preload={index === 0 ? "auto" : "metadata"}
                onCanPlay={index === 0 ? handleCanPlay : undefined}
                className="h-full w-full object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      ))}

      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 bg-[#0a1a10]/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1a10]/80 via-transparent to-[#0a1a10]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a10]/60 via-transparent to-[#0a1a10]/40" />

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {heroVideos.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveIndex(i);
              if (timerRef.current) clearInterval(timerRef.current);
              timerRef.current = setInterval(advanceSlide, VIDEO_HOLD_DURATION);
            }}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === activeIndex
                ? "w-10 bg-gold"
                : "w-4 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Eco-Friendly NYC Garden & Plant Services
          </p>
          <h1 className="font-heading text-5xl font-bold leading-tight text-white md:text-7xl">
            Welcome to
            <br />
            <span className="text-gold">Isaiah&apos;s Figtree</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl"
        >
          Bringing nature to New York City through sustainable gardening,
          plantscaping, and horticultural education.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/portfolio"
            className="rounded-full bg-gold px-8 py-4 text-base font-semibold text-forest transition-all hover:bg-gold-light hover:shadow-xl"
          >
            View Our Work
          </Link>
          <a
            href="mailto:isaiahsfigtree@gmail.com"
            className="rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-white/50">
            Scroll
          </span>
          <svg
            className="h-5 w-5 text-white/50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
