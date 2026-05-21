import { Hero, About, Services, Projects, Skills, Contact } from "@/sections";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
