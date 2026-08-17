
"use client";

import Hyperspeed from "@/components/react-bits/backgrounds/Hyperspeed";
import { hyperspeedPresets } from "@/components/react-bits/backgrounds/Hyperspeed/hyperspeedPresets";
import CardNav from "@/components/react-bits/navigation/CardNav/CardNav";
import RotatingText from "@/components/react-bits/text-animations/RotatingText/RotatingText";
import { motion } from "motion/react";

export default function Hero() {
  const navItems = [
    {
      label: "About",
      bgColor: "#171717",
      textColor: "#ffffff",
      links: [
        {
          label: "About Me",
          href: "#about",
          ariaLabel: "Go to About section",
        },
      ],
    },
    {
      label: "Projects",
      bgColor: "#202020",
      textColor: "#ffffff",
      links: [
        {
          label: "View Projects",
          href: "#projects",
          ariaLabel: "Go to Projects section",
        },
      ],
    },
    {
      label: "Contact",
      bgColor: "#292929",
      textColor: "#ffffff",
      links: [
        {
          label: "Get In Touch",
          href: "#contact",
          ariaLabel: "Go to Contact section",
        },
      ],
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Hyperspeed background */}
      <div className="absolute inset-0 z-0">
        <Hyperspeed effectOptions={hyperspeedPresets.six} />
      </div>

      {/* Atmospheric overlay */}
      <div className="absolute inset-0 z-[1] bg-black/20" />

      {/* Bottom fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[30vh]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0.8) 70%, #000000 100%)",
        }}
      />

      {/* Navigation */}
      <div className="relative z-30">
        <CardNav
          items={navItems}
          baseColor="rgba(255,255,255,0.12)"
          menuColor="#ffffff"
          buttonBgColor="rgba(255,255,255,0.12)"
          buttonTextColor="#ffffff"
          ease="power3.out"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-20 flex min-h-screen items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.2,
          }}
          className="flex w-full max-w-5xl flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              ease: "easeOut",
            }}
            className="mb-6 text-sm uppercase tracking-[0.3em] text-white/60"
          >
            Creative Developer
          </motion.p>

          {/* Rotating hero statement */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex min-h-[110px] items-center justify-center"
          >
            <RotatingText
              texts={[
                "Programmer.",
                "Web designer.",
                "SPA developer.",
                "Problem solver.",
              ]}
              mainClassName="text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              staggerFrom="last"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-120%", opacity: 0 }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden"
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 400,
              }}
              rotationInterval={3000}
              splitBy="characters"
              auto
              loop
            />
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
              ease: "easeOut",
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:border-white/40 hover:bg-white/20"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/10 bg-black/20 px-7 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              Let's Talk
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.5,
          duration: 1,
        }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-xs uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-white"
      >
        Scroll
      </motion.a>
    </section>
  );
}
