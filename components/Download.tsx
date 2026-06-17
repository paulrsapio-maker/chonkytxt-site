"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DownloadIcon, GitHubIcon } from "@/components/icons";

const REPO = "https://github.com/paulrsapio-maker/chonkytxt";
const RELEASE = "https://github.com/paulrsapio-maker/chonkytxt/releases/latest";

export function Download() {
  const reduce = useReducedMotion();

  return (
    <section id="download" className="relative overflow-hidden scroll-mt-16">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-clay/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-3xl px-6 py-28 text-center md:py-36">
        <motion.img
          src="/chonkers/chonkers-sit.png"
          alt=""
          aria-hidden="true"
          className="pixelated mx-auto mb-8 w-24 select-none"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          draggable={false}
        />
        <h2 className="font-mono text-6xl leading-[0.95] md:text-7xl">Bring the cat home.</h2>
        <p className="mx-auto mt-6 max-w-xl font-mono text-2xl text-muted">
          Free to download, free to use with your own Claude key. Your notes never leave your Mac.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={RELEASE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg bg-clay px-7 py-3.5 font-mono text-xl text-bg transition-all hover:-translate-y-0.5 hover:bg-clay-bright focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none"
          >
            <DownloadIcon /> Download for Mac
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg border border-line px-7 py-3.5 font-mono text-xl text-ink transition-colors hover:border-ink/30 hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:outline-none"
          >
            <GitHubIcon /> View on GitHub
          </a>
        </div>

        <p className="mt-6 font-mono text-lg text-faint">
          macOS · Apple Silicon · v0.2.0 · unsigned (right-click → Open on first launch)
        </p>
      </div>
    </section>
  );
}
