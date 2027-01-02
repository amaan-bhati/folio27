import { Hero } from "@/components/hero/hero";
import { Archive } from "@/components/archive/archive";
import { Community } from "@/components/community/community";

export default function Home() {
  return (
    <main>
      <Hero />
      <Archive />
      <Community />
    </main>
  );
}
