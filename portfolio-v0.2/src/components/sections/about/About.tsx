"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

const words = [
  "I",
  "build",
  "digital",
  "experiences",
  "where",
  "thoughtful",
  "design,",
  "clean",
  "code,",
  "and",
  "motion",
  "come",
  "together.",
  "I",
  "enjoy",
  "turning",
  "ideas",
  "into",
  "interfaces",
  "that",
  "feel",
  "as",
  "good",
  "as",
  "they",
  "look.",
];

export default function About() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative h-[220vh] w-full bg-[#050505]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6">
        <div className="w-full max-w-6xl">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-white/30">
              About
            </p>
          </div>

          <p className="flex flex-wrap gap-x-[0.3em] gap-y-1 font-serif text-4xl leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
            {words.map((word, index) => (
              <Word
                key={`${word}-${index}`}
                word={word}
                index={index}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = start + 1 / total;

  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.08), end],
    [0.18, 1]
  );

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block text-white"
    >
      {word}
    </motion.span>
  );
}