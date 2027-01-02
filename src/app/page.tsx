import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Archive } from "@/components/archive/archive";
import { Community } from "@/components/community/community";
import { Toolbox } from "@/components/toolbox/toolbox";
import { OpenSource } from "@/components/opensource/opensource";
import { Speaker } from "@/components/speaker/speaker";
import { Voices } from "@/components/voices/voices";
import { Journal } from "@/components/journal/journal";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Archive />
      <Toolbox />
      <OpenSource />
      <Community />
      <Speaker />
      <Voices />
      <Journal />
    </main>
  );
}
