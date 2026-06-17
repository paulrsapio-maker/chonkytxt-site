"use client";

import { motion } from "framer-motion";
import { GitHubIcon } from "@/components/icons";
import { ChonkersWalk } from "@/components/Chonkers";

const REPO = "https://github.com/paulrsapio-maker/chonkytxt";

type Tone = "done" | "now" | "soon";
const ROADMAP: { tag: string; tone: Tone; items: string[] }[] = [
  { tag: "SHIPPED", tone: "done", items: ["Notes + Chonkers", "Groups", "Memory", "Tasks", "Tidy"] },
  { tag: "NEXT", tone: "now", items: ["Search at scale", "Talk to Chonkers (voice + Whisper)"] },
  {
    tag: "PLANNED",
    tone: "soon",
    items: ["Encrypted note sharing", "Password vault", "Cloud sync + hosted tier"],
  },
];

function pillClass(tone: Tone) {
  const base =
    "inline-block rounded-md px-2.5 py-1.5 font-pixel text-[0.58rem] tracking-[0.15em] ";
  if (tone === "done") return base + "bg-blue/15 text-blue";
  if (tone === "now") return base + "bg-clay/15 text-clay";
  return base + "bg-elevated text-faint";
}

export function BuiltInPublic() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface/40">
      <ChonkersWalk />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-pixel text-[0.68rem] tracking-[0.2em] text-clay">BUILT IN PUBLIC</p>
          <h2 className="mt-6 font-mono text-5xl leading-[0.95] md:text-6xl">
            Watch the cat <span className="text-clay">grow up</span>.
          </h2>
          <p className="mt-5 font-mono text-2xl text-muted">
            Every release and half-baked idea ships in the open. Star the repo, follow along, or
            fork it and raise your own cat.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-line bg-bg px-6 py-3 font-mono text-xl text-ink transition-colors hover:border-clay/40 hover:bg-elevated focus-visible:ring-2 focus-visible:ring-clay focus-visible:outline-none"
            >
              <GitHubIcon /> Star on GitHub
            </a>
          </div>
        </div>

        {/* roadmap */}
        <div className="mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-3">
          {ROADMAP.map((col, i) => (
            <motion.div
              key={col.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="rounded-xl border border-line bg-bg/60 p-6"
            >
              <span className={pillClass(col.tone)}>{col.tag}</span>
              <ul className="mt-4 space-y-2.5 font-mono text-lg text-muted">
                {col.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center font-mono text-xl text-faint">
          Core access stays <span className="text-blue">free, always</span>. You only pay when you
          want it hosted.
        </p>
      </div>
    </section>
  );
}
