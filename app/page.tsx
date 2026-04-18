import { Hero } from "@/components/home/Hero";
import { StatsTicker } from "@/components/home/StatsTicker";
import { Skills } from "@/components/home/Skills";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsTicker />
      <Skills />
      <FeaturedProjects />
    </>
  );
}
