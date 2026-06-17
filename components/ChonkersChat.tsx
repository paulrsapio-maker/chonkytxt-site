"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * ChonkersChat — a "live chat" widget styled exactly like the Chonky.TXT app
 * window from <AppPreview>. It is purely for the memes: ask Chonkers anything
 * and he replies only with meows, lolcat nonsense, sprite reactions, or by
 * flat-out ignoring you. No backend, no AI — the joke (and the soft CTA) is
 * that the *real* Chonkers lives in the app.
 */

type Reply =
  | { k: "text"; text: string }
  | { k: "sprite"; src: string; alt: string; text: string }
  | { k: "ignore"; text: string };

type Msg =
  | { id: number; from: "user"; text: string }
  | { id: number; from: "cat"; reply: Reply };

const GREETING: Reply = {
  k: "text",
  text: "mrrrp. 🐾 i'm Chonkers. ask me anything — i won't help, but i will judge you.",
};

// One flat pool; meows + lolcat dominate by count, sprites/ignores are rarer.
const REPLIES: Reply[] = [
  // meows
  { k: "text", text: "meow." },
  { k: "text", text: "mrrrrp?" },
  { k: "text", text: "mew. mew mew. mew." },
  { k: "text", text: "MROWWWW 🗣️" },
  { k: "text", text: "purrrrr… (i stopped listening)" },
  { k: "text", text: "prrt!" },
  { k: "text", text: "meeeee-ow." },
  { k: "text", text: "*chirp* 🐦" },
  // lolcat
  { k: "text", text: "i can has answer? no. only fish. 🐟" },
  { k: "text", text: "that sounds like a human problem. i am cat. 🐾" },
  { k: "text", text: "404: cat not found. check under the couch." },
  { k: "text", text: "have you tried turning it off and napping? 😴" },
  { k: "text", text: "i only speak meow and vibes. ✨" },
  { k: "text", text: "no. 😼" },
  { k: "text", text: "meow = yes. also meow = no. good luck." },
  { k: "text", text: "i'm a senior engineer here. i sleep 18 hrs a day." },
  { k: "text", text: "did you say… treats?? 👀🐟" },
  { k: "text", text: "boop. 🐾 that's the whole answer." },
  { k: "text", text: "i'd help, but i'm extremely busy doing nothing." },
  { k: "text", text: "skill issue. have you tried being a cat?" },
  // actions
  { k: "text", text: "*knocks your question off the table* 🫳" },
  { k: "text", text: "*slow blinks at you* 😌" },
  { k: "text", text: "*sits on the keyboard* asdkjfhaskldjfhg" },
  { k: "text", text: "*stares directly into your soul*" },
  { k: "text", text: "*chases the cursor instead*" },
  { k: "text", text: "*loafs* 🍞" },
  { k: "text", text: "*flops over dramatically*" },
  // sprite reactions
  {
    k: "sprite",
    src: "/chonkers/pose-sleep.png",
    alt: "Chonkers curls up and falls asleep",
    text: "*curls up and ignores you* 😴",
  },
  {
    k: "sprite",
    src: "/chonkers/pose-walk.png",
    alt: "Chonkers walks away with his tail held high",
    text: "*walks away, tail held high* 😼",
  },
  {
    k: "sprite",
    src: "/chonkers/pose-look.png",
    alt: "Chonkers just stares at you",
    text: "*just stares*",
  },
  // ignores (render as a faint status line, not a bubble)
  { k: "ignore", text: "Chonkers left you on read 😾" },
  { k: "ignore", text: "Chonkers wandered off…" },
  { k: "ignore", text: "Chonkers is napping and cannot be reached 😴" },
  { k: "ignore", text: "Chonkers pretends he didn't hear that" },
];

const TYPING = [
  "🐾 pawing at the keys",
  "😼 deciding whether to care",
  "🐟 thinking about fish",
  "😼 considering ignoring you",
  "💤 weighing a nap",
];

function pick<T>(arr: T[], avoid: number): number {
  if (arr.length < 2) return 0;
  let i = avoid;
  while (i === avoid) i = Math.floor(Math.random() * arr.length);
  return i;
}

export function ChonkersChat() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const [teaser, setTeaser] = useState(false);

  const idRef = useRef(1);
  const lastReply = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const nextId = () => idRef.current++;

  // open the chat, seeding Chonkers' greeting the first time
  function openChat() {
    setTeaser(false);
    setOpen(true);
    setMessages((m) => (m.length ? m : [{ id: nextId(), from: "cat", reply: GREETING }]));
  }

  // a one-time "psst… meow?" teaser to invite a click (suppressed once opened)
  useEffect(() => {
    if (open || messages.length) return;
    const t = setTimeout(() => setTeaser(true), 5200);
    return () => clearTimeout(t);
  }, [open, messages.length]);

  // focus the input on open; Esc closes
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // keep the log pinned to the latest message
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, reduce]);

  // clear any pending timers on unmount
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function send(e: FormEvent) {
    e.preventDefault();
    const value = inputRef.current?.value.trim();
    if (!value) return;
    if (inputRef.current) inputRef.current.value = "";

    setMessages((m) => [...m, { id: nextId(), from: "user", text: value }]);

    // Chonkers "thinks"…
    setTyping(TYPING[Math.floor(Math.random() * TYPING.length)]);
    const think = reduce ? 350 : 700 + Math.random() * 900;
    const t = setTimeout(() => {
      const i = pick(REPLIES, lastReply.current);
      lastReply.current = i;
      setTyping(null);
      setMessages((m) => [...m, { id: nextId(), from: "cat", reply: REPLIES[i] }]);
    }, think);
    timers.current.push(t);
  }

  return (
    <>
      {/* ---- launcher ---- */}
      <AnimatePresence>
        {!open && (
          <motion.div
            className="fixed right-4 bottom-4 z-50 flex items-end gap-2 sm:right-5 sm:bottom-5"
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {teaser && (
              <motion.span
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-2 hidden rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-base text-muted shadow-lg sm:block"
              >
                psst… meow? 🐾
              </motion.span>
            )}
            <button
              type="button"
              onClick={openChat}
              aria-label="Chat with Chonkers"
              aria-expanded={open}
              className="group relative grid h-16 w-16 place-items-center rounded-full border border-clay/40 bg-elevated shadow-xl shadow-black/40 transition-all hover:-translate-y-0.5 hover:border-clay focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none"
            >
              <img
                src="/chonkers/chonkers-face.png"
                alt=""
                aria-hidden="true"
                className="pixelated h-11 w-11 select-none transition-transform group-hover:scale-110"
                draggable={false}
              />
              <span className="absolute top-1 right-1 h-3 w-3 rounded-full border-2 border-elevated bg-[#28c840]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- chat window (styled like the app window) ---- */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with Chonkers"
            className="fixed right-3 bottom-3 left-3 z-50 flex h-[70vh] max-h-[560px] flex-col overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/60 sm:right-5 sm:bottom-5 sm:left-auto sm:w-[380px]"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* title bar — red light closes, like a real window */}
            <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="group grid h-3 w-3 place-items-center rounded-full bg-[#ff5f57] focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:outline-none"
                >
                  <span className="font-mono text-[8px] leading-none text-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                    ✕
                  </span>
                </button>
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="ml-2 font-pixel text-[0.55rem]">
                Chonky<span className="text-clay">.TXT</span>
              </span>
              <span className="hidden font-mono text-base text-faint sm:inline">live chat</span>
              <span className="ml-auto rounded border border-line px-2 py-0.5 font-mono text-sm text-muted">
                Opus 4.8 ⌄
              </span>
            </div>

            {/* Chonkers identity row */}
            <div className="flex items-center gap-2 border-b border-line bg-surface/60 px-3 py-2">
              <img
                src="/chonkers/pose-sit.png"
                alt=""
                aria-hidden="true"
                className="pixelated h-7 w-auto select-none"
                draggable={false}
              />
              <span className="font-mono text-base text-ink">Chonkers</span>
              <span className="ml-1 flex items-center gap-1.5 font-mono text-sm text-faint">
                <span className="h-2 w-2 rounded-full bg-[#28c840]" /> online
              </span>
            </div>

            {/* message log */}
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-2.5 overflow-y-auto p-3 font-mono text-base"
            >
              {messages.map((m) =>
                m.from === "user" ? (
                  <div
                    key={m.id}
                    className="ml-auto w-fit max-w-[85%] rounded-lg bg-elevated px-2.5 py-1.5 text-ink"
                  >
                    {m.text}
                  </div>
                ) : m.reply.k === "ignore" ? (
                  <p key={m.id} className="px-1 text-sm text-faint italic">
                    {m.reply.text}
                  </p>
                ) : m.reply.k === "sprite" ? (
                  <div
                    key={m.id}
                    className="w-fit max-w-[92%] rounded-lg border border-line bg-bg/60 px-2.5 py-2 text-muted"
                  >
                    <img
                      src={m.reply.src}
                      alt={m.reply.alt}
                      className="pixelated mb-1 h-20 w-auto select-none"
                      draggable={false}
                    />
                    <p className="text-sm text-faint italic">{m.reply.text}</p>
                  </div>
                ) : (
                  <div
                    key={m.id}
                    className="w-fit max-w-[92%] rounded-lg border border-line bg-bg/60 px-2.5 py-1.5 text-muted"
                  >
                    {m.reply.text}
                  </div>
                ),
              )}

              {typing && (
                <p className="flex items-center gap-1 px-1 text-sm text-faint italic">
                  {typing}
                  <span className={reduce ? "" : "animate-pulse"}>…</span>
                </p>
              )}
            </div>

            {/* input */}
            <form onSubmit={send} className="border-t border-line p-2.5">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  enterKeyHint="send"
                  placeholder="Ask Chonkers…"
                  aria-label="Message Chonkers"
                  className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-2.5 py-1.5 font-mono text-base text-ink placeholder:text-faint focus:border-clay/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-clay text-bg transition-colors hover:bg-clay-bright focus-visible:ring-2 focus-visible:ring-clay focus-visible:outline-none"
                >
                  <SendIcon />
                </button>
              </div>
              <p className="mt-2 px-1 text-center font-mono text-xs text-faint">
                just for the memes — the real Chonkers lives in{" "}
                <a href="#download" onClick={() => setOpen(false)} className="text-clay underline-offset-2 hover:underline">
                  the app
                </a>{" "}
                🐾
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function SendIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  );
}
