import { GitHubIcon } from "@/components/icons";

const REPO = "https://github.com/paulrsapio-maker/chonkytxt";
const RELEASE = "https://github.com/paulrsapio-maker/chonkytxt/releases/latest";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <img
            src="/chonkers/chonkers-sit.png"
            alt=""
            aria-hidden="true"
            className="pixelated h-8 w-auto select-none"
            draggable={false}
          />
          <span className="font-pixel text-xs text-ink">
            Chonky<span className="text-clay">.TXT</span>
          </span>
        </div>

        <nav className="flex items-center gap-6 font-mono text-lg text-muted">
          <a href="#features" className="transition-colors hover:text-ink">
            Features
          </a>
          <a
            href={RELEASE}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Download
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <GitHubIcon size={16} /> GitHub
          </a>
        </nav>

        <p className="font-mono text-base text-faint">Powered by Claude · built in public 🐾</p>
      </div>
    </footer>
  );
}
