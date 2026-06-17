import { Hero } from "@/components/Hero";
import { AppPreview } from "@/components/AppPreview";
import { Features } from "@/components/Features";
import { BuiltInPublic } from "@/components/BuiltInPublic";
import { Download } from "@/components/Download";
import { Footer } from "@/components/Footer";
import { ChonkersChat } from "@/components/ChonkersChat";

export default function Home() {
  return (
    <div className="relative bg-bg text-ink">
      <Hero />
      <AppPreview />
      <Features />
      <BuiltInPublic />
      <Download />
      <Footer />
      <ChonkersChat />
    </div>
  );
}
