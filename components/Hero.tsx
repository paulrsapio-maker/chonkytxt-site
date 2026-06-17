"use client";

import { motion, useReducedMotion } from "framer-motion";

const REPO = "https://github.com/paulrsapio-maker/chonkytxt";
const RELEASE = "https://github.com/paulrsapio-maker/chonkytxt/releases/latest";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      {/* dot-grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(var(--color-faint)_1px,transparent_1px)] [background-size:22px_22px]" />
      {/* warm overhead glow */}
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[42rem] w-[64rem] -translate-x-1/2 rounded-full bg-clay/[0.08] blur-[130px]" />

      {/* nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-pixel text-sm text-ink">
          Chonky<span className="text-clay">.TXT</span>
        </span>
        <nav className="flex items-center gap-5 font-mono text-xl sm:gap-7">
          <a
            href="#features"
            className="hidden text-muted transition-colors hover:text-ink sm:inline"
          >
            Features
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={RELEASE}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-clay/40 px-4 py-1.5 text-clay transition-colors hover:bg-clay hover:text-bg focus-visible:ring-2 focus-visible:ring-clay focus-visible:outline-none"
          >
            Download
          </a>
        </nav>
      </header>

      {/* hero */}
      <main className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 pt-10 pb-24 md:grid-cols-2 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-pixel text-[0.68rem] leading-relaxed tracking-[0.2em] text-clay">
            FREE · LOCAL-FIRST · OPEN SOURCE
          </p>
          <h1 className="mt-6 font-mono text-4xl leading-[1.04] sm:text-5xl">
            Chonky<span className="text-clay">.TXT</span>{" "}is what you&apos;d get if Sublime&nbsp;Text
            and a <span className="text-blue">Claude</span> chat had a{" "}
            <span className="text-clay">cat</span>.
          </h1>
          <p className="mt-6 max-w-md font-mono text-2xl leading-snug text-muted">
            Meet <span className="text-blue">Chonkers</span> — he reads across all your notes, pulls
            out your tasks, tidies the chaos, and remembers who you are. Free, local-first, yours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={RELEASE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-clay px-6 py-3 font-mono text-xl text-bg transition-all hover:-translate-y-0.5 hover:bg-clay-bright focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none"
            >
              <DownloadIcon /> Download for Mac
            </a>
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-line px-6 py-3 font-mono text-xl text-ink transition-colors hover:border-ink/30 hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:outline-none"
            >
              <GitHubIcon /> View on GitHub
            </a>
          </div>
          <p className="mt-5 font-mono text-lg text-faint">
            Bring your own Claude key · macOS (Apple Silicon) · v0.2.0
          </p>
        </motion.div>

        {/* Chonkers */}
        <motion.div
          className="relative flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
        >
          <div className="absolute bottom-8 h-10 w-44 rounded-[50%] bg-clay/20 blur-2xl" />
          <motion.img
            src="/chonkers/chonkers-sit.png"
            alt="Chonkers, a pixel-art seal-point ragdoll cat, sitting"
            width={320}
            height={320}
            className="pixelated relative w-60 max-w-full select-none md:w-80"
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
            draggable={false}
          />
        </motion.div>
      </main>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.34.85 0 1.7.12 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}
