
"use client";

import { motion } from "motion/react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/FushiguroZenin",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    target: "_blank"
  },
  {
    label: "Email",
    href: "mailto:tonioladeji@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer
  id="footer"
  className="relative overflow-hidden bg-[#030303] text-white"
>
  <div className="mx-auto flex w-full max-w-7xl flex-col px-6 py-20 md:px-12 md:py-24 lg:px-16">

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="ml-auto max-w-5xl text-right"
        >
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-white/70">
            End of the line
          </p>

          <h2 className="font-serif text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[8rem]">
            Let&apos;s create
            <br />
            together.
          </h2>
        </motion.div>

        {/* Footer links */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="mt-24 grid gap-12 border-t border-white/10 pt-8 text-right md:grid-cols-3"
        >
          {/* Availability */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/110">
              Available for
            </p>

            <p className="mt-3 text-sm text-white/110">
              Freelance &amp; creative projects
            </p>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/110">
              Elsewhere
            </p>

            <div className="mt-3 flex flex-col items-end gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group flex w-fit items-center gap-2 text-sm text-white/110 transition-colors duration-300 hover:text-white"
                >
                  <span>{social.label}</span>

                  <span className="translate-y-[1px] text-white/110 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Back to top */}
          <div className="flex justify-end">
            <a
              href="#hero"
              className="group flex w-fit items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/110 transition-colors duration-300 hover:text-white"
            >
              Back to top

              <span className="transition-transform duration-300 group-hover:-translate-y-1">
                ↑
              </span>
            </a>
          </div>
        </motion.div>

        {/* Bottom line */}
        <div className="mt-12 flex flex-col gap-3 text-[10px] uppercase tracking-[0.18em] text-white/110 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} — All rights reserved</span>

          <span>Designed &amp; developed with intention</span>
        </div>
      </div>
    </footer>
  );
}
