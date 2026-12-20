import { Hero } from "@/components/sections/Hero";
// Bento grid (components/sections/Bento.tsx) is hidden for now; import it and
// put <Bento /> back after <Hero /> to show it again.
import { Features } from "@/components/sections/Features";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <main id="main" className="overflow-x-clip">
        <div className="mx-auto flex w-full max-w-[1060px] flex-col px-4">
          <Hero />
          <Features />
        </div>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
