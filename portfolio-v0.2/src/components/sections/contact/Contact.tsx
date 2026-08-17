
"use client";

import {
  motion,
  useInView,
} from "motion/react";
import { useRef } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    margin: "-20% 0px",
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-12 lg:px-16"
    >
      <div className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-7xl flex-col justify-between">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/30">
            Contact
          </p>
        </motion.div>

        {/* Main statement */}
        <div className="max-w-5xl">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={
                isInView
                  ? { y: 0 }
                  : { y: "100%" }
              }
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-[9rem]"
            >
              Have a project
            </motion.h2>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={
                isInView
                  ? { y: 0 }
                  : { y: "100%" }
              }
              transition={{
                duration: 1,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-6xl leading-[0.95] tracking-tight text-white/15 md:text-8xl lg:text-[9rem]"
            >
              in mind?
            </motion.h2>
          </div>

          <div className="mt-2 overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={
                isInView
                  ? { y: 0 }
                  : { y: "100%" }
              }
              transition={{
                duration: 1,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-[9rem]"
            >
              Let's get started.
            </motion.h2>
          </div>
        </div>

        {/* Bottom interaction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 25 }
          }
          transition={{
            duration: 0.8,
            delay: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col gap-10 border-t border-white/[0.08] pt-8 md:flex-row md:items-end md:justify-between"
        >
          {/* CTA */}
          <a
            href="mailto:tonioladeji@gmail.com"
            className="group inline-flex w-fit items-center gap-4 text-sm uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-white"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-lg transition-all duration-500 group-hover:border-white/40 group-hover:bg-white/[0.1]">
              ↗
            </span>

            <span>Get in touch</span>
          </a>

          {/* Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/65">
            <a
              href="https://github.com/FushiguroZenin"
              className="transition-colors duration-300 hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com"
              className="transition-colors duration-300 hover:text-white"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:tonioladeji@gmail.com"
              className="transition-colors duration-300 hover:text-white"
            >
              Email ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
