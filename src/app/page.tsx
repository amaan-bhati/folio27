import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Archive } from "@/components/archive/archive";
import { Community } from "@/components/community/community";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Archive />
      <Community />
    </main>
  );
}
