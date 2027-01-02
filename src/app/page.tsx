import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Archive } from "@/components/archive/archive";
import { Community } from "@/components/community/community";
import { Toolbox } from "@/components/toolbox/toolbox";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Archive />
      <Toolbox />
      <Community />
    </main>
  );
}
