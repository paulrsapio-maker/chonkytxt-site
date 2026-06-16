"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Feature = { icon: ReactNode; title: string; body: string };

const FEATURES: Feature[] = [
  {
    icon: <SearchIcon />,
    title: "Reads across everything",
    body: "Ask about any note and Chonkers searches your whole vault — not just the one you have open.",
  },
  {
    icon: <TasksIcon />,
    title: "Pulls out your tasks",
    body: "He spots the to-dos buried in your writing and files them into a running checklist.",
  },
  {
    icon: <MemoryIcon />,
    title: "Remembers who you are",
    body: "A persistent memory of your projects, people, and preferences — like Claude Code, for your notes.",
  },
  {
    icon: <FolderIcon />,
    title: "Groups your notes",
    body: "Right-click to file notes into groups, the same way you'd organize projects.",
  },
  {
    icon: <TidyIcon />,
    title: "Tidy",
    body: "Brain-dumped a mess? One click turns cat-scratch into clean, readable Markdown.",
  },
  {
    icon: <KeyIcon />,
    title: "Your key, your call",
    body: "Bring your own Claude key and it's free, forever. Local-first — your notes never leave your Mac.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-pixel text-[0.68rem] tracking-[0.2em] text-clay">WHAT CHONKERS DOES</p>
        <h2 className="mt-6 font-mono text-5xl leading-[0.95] md:text-6xl">
          An AI cat who actually <span className="text-blue">reads</span> your notes.
        </h2>
        <p className="mt-5 font-mono text-2xl text-muted">
          Not a chatbot bolted on the side — Chonkers lives in your vault and works across all of it.
        </p>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: "easeOut" }}
            className="group rounded-xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-clay/40"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-clay/10 text-clay transition-colors duration-200 group-hover:bg-clay/20">
              {f.icon}
            </div>
            <h3 className="mt-5 font-mono text-2xl text-ink">{f.title}</h3>
            <p className="mt-2 font-mono text-lg leading-snug text-muted">{f.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---- inline pixel-friendly line icons ------------------------------------ */

const ICON =
  "h-[22px] w-[22px]" as const;

function SearchIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function TasksIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function MemoryIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>
  );
}

function TidyIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" />
      <path d="M19 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7.5" cy="16.5" r="4.5" />
      <path d="M10.8 13.2 20 4" />
      <path d="m16 6 2 2" />
      <path d="m18.5 8.5 2-2" />
    </svg>
  );
}
