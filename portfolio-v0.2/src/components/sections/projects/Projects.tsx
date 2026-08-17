
"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

const projects = [
  {
    number: "01",
    title: "Lina",
    description:
      "A fast efficient and smart solution to finance.",
    stack: "Next.js · TypeScript · React",
    href: "https://lina-pied.vercel.app/",
  },
  {
    number: "02",
    title: "Ruby",
    description:
      "A marketplace concept combining a bold visual identity with a modern commerce experience.",
    stack: "React · Tailwind CSS · Node.js",
    href: "https://marvelous-creponne-3387fe.netlify.app/",
  },
  {
    number: "03",
    title: "Alaska",
    description:
      "An experimental Web3 project exploring NFT minting and blockchain interaction.",
    stack: "Solidity · Hardhat · React",
    href: "#",
  },
  {
    number: "04",
    title: "Portfolio",
    description:
      "A personal portfolio exploring interaction, motion, typography, and creative development.",
    stack: "Next.js · TypeScript · Motion",
    href: "#",
  },
];

const CARD_WIDTH = 460;
const CARD_GAP = 32;

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [scrollDistance, setScrollDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /*
   * The gallery should only travel far enough for
   * the final card to reach the right edge of the
   * visible catalogue area.
   */
  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const updateDistance = () => {
      const galleryWidth =
        projects.length * CARD_WIDTH +
        (projects.length - 1) * CARD_GAP;

      const viewportWidth = viewport.clientWidth;

      const distance = Math.max(
        0,
        galleryWidth - viewportWidth
      );

      setScrollDistance(distance);
    };

    updateDistance();

    const resizeObserver = new ResizeObserver(updateDistance);
    resizeObserver.observe(viewport);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -scrollDistance]
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-[#050505]"
      style={{
        /*
         * One viewport of vertical scroll per card.
         * The sticky viewport remains locked while the
         * horizontal catalogue moves.
         */
        height: `${projects.length * 100}vh`,
      }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-6 py-16 md:px-12 md:py-20 lg:px-16">

          {/* Section heading */}
          <div className="shrink-0">
            <p className="text-xs uppercase tracking-[0.3em] text-white/35">
              Selected Work
            </p>

            <h2 className="mt-3 font-serif text-5xl tracking-tight text-white md:text-6xl">
              Projects
            </h2>
          </div>

          {/* Horizontal catalogue */}
          <div
            ref={viewportRef}
            className="relative flex min-h-0 flex-1 items-center overflow-visible"
          >
            <motion.div
              style={{ x }}
              className="flex w-max items-center gap-8 will-change-transform"
            >
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                />
              ))}
            </motion.div>
          </div>

          {/* Footer / scroll indicator */}
          <div className="flex shrink-0 items-center justify-between pt-8">
            <span className="text-xs uppercase tracking-[0.2em] text-white/85">
              Scroll to explore
            </span>

            <span className="text-xs text-white/20">
              01 — 04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <motion.article
      className="relative h-[52vh] w-[460px] shrink-0 overflow-hidden rounded-3xl border border-white/[0.12] bg-white/[0.055] backdrop-blur-2xl"
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Glass highlight */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-transparent" />

      {/* Inner glass border */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.04]" />

      <div className="relative flex h-full flex-col justify-between p-8 md:p-10">

        {/* Header */}
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs tracking-[0.2em] text-white/80">
            {project.number}
          </span>

          <span className="text-xs uppercase tracking-[0.15em] text-white/25">
            Project
          </span>
        </div>

        {/* Content */}
        <div>
          <h3 className="font-serif text-5xl tracking-tight text-white md:text-6xl">
            {project.title}
          </h3>

          <div className="mt-8 border-t border-white/10 pt-5">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-xs">
                <p className="text-xs leading-relaxed text-white/85">
                  {project.description}
                </p>

                <p className="mt-4 text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/70">
                  {project.stack}
                </p>
              </div>

              <a
                href={project.href}
                aria-label={`View ${project.title} project`}
                className="shrink-0 text-lg text-white/50 transition-colors duration-300 hover:text-white"
              >
                ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
