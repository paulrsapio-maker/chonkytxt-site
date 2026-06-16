"use client";

import { motion } from "framer-motion";

export function AppPreview() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-pixel text-[0.68rem] tracking-[0.2em] text-clay">INSIDE CHONKY.TXT</p>
        <h2 className="mt-6 font-mono text-5xl leading-[0.95] md:text-6xl">
          Your notes on the left.
          <br />
          <span className="text-blue">Chonkers</span> on the right.
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-xl border border-line shadow-2xl shadow-black/50"
      >
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="ml-2 font-pixel text-[0.55rem]">
            Chonky<span className="text-clay">.TXT</span>
          </span>
          <span className="hidden font-mono text-base text-faint sm:inline">Welcome.md</span>
          <span className="ml-auto rounded border border-line px-2 py-0.5 font-mono text-sm text-muted">
            Opus 4.8 ⌄
          </span>
        </div>

        {/* panes */}
        <div className="grid h-[360px] grid-cols-[1fr_180px] bg-bg md:h-[400px] md:grid-cols-[150px_1fr_230px]">
          {/* sidebar */}
          <aside className="hidden border-r border-line bg-surface/40 p-3 font-mono text-base md:block">
            <p className="px-1 text-sm tracking-wide text-faint">NOTES</p>
            <div className="mt-1.5 space-y-0.5">
              <div className="rounded-md bg-clay/15 px-2 py-1 text-ink">Welcome</div>
              <div className="rounded-md px-2 py-1 text-muted">Roadmap</div>
              <div className="rounded-md px-2 py-1 text-muted">Meeting notes</div>
            </div>
            <p className="mt-3 px-1 text-sm tracking-wide text-faint">▾ RECIPES</p>
            <div className="mt-1.5 space-y-0.5">
              <div className="rounded-md px-2 py-1 pl-3 text-muted">Carbonara</div>
            </div>
          </aside>

          {/* editor */}
          <div className="overflow-hidden p-5 font-mono leading-relaxed md:p-6">
            <p className="text-2xl text-clay">Welcome 🐾</p>
            <p className="mt-3 text-xl text-muted">
              Hey, I'm <span className="text-blue">Chonkers</span> — I live in your notes.
            </p>
            <p className="mt-3 text-xl text-muted">Ask me to:</p>
            <ul className="mt-1 text-xl text-muted">
              <li>— search across everything you&apos;ve written</li>
              <li>— pull the tasks out of a messy note</li>
              <li>— tidy up your cat-scratch</li>
            </ul>
            <p className="mt-4 text-lg text-faint">Right-click a note to file it into a group…</p>
          </div>

          {/* chonkers panel */}
          <aside className="flex flex-col border-l border-line bg-surface">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <img
                src="/chonkers/chonkers-sit.png"
                alt=""
                aria-hidden="true"
                className="pixelated h-6 w-auto select-none"
                draggable={false}
              />
              <span className="font-mono text-base text-ink">Chonkers</span>
            </div>
            <div className="flex-1 space-y-2.5 overflow-hidden p-3 font-mono text-base">
              <div className="ml-auto w-fit max-w-[85%] rounded-lg bg-elevated px-2.5 py-1.5 text-ink">
                what do I owe Sam?
              </div>
              <div className="w-fit max-w-[92%] rounded-lg border border-line bg-bg/60 px-2.5 py-1.5 text-muted">
                Found it in <span className="text-clay">Meeting&nbsp;notes</span> — the Q3 deck, due
                Friday. Added it to your tasks. 🐾
              </div>
              <div className="px-1 text-sm text-faint italic">🔍 Searching your notes…</div>
            </div>
            <div className="border-t border-line p-2.5">
              <div className="rounded-lg border border-line px-2.5 py-1.5 font-mono text-base text-faint">
                Ask Chonkers…
              </div>
            </div>
          </aside>
        </div>

        {/* status bar */}
        <div className="flex items-center gap-3 border-t border-line bg-surface px-3 py-1.5 font-mono text-sm text-faint">
          <span>¶ Text</span>
          <span>42 words</span>
          <span className="ml-auto">Phase 3 · connected</span>
        </div>
      </motion.div>
    </section>
  );
}
