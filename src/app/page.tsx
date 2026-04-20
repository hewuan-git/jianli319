import Hero from "@/components/Hero";
import About from "@/components/About";
import Strengths from "@/components/Strengths";
import Portfolio from "@/components/Portfolio";
import WhyTopbook from "@/components/WhyTopbook";
import Contact from "@/components/Contact";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  return (
    <main>
      <AudioPlayer />
      <Hero />
      <About />
      <Strengths />
      <Portfolio />
      <WhyTopbook />
      <Contact />
    </main>
  );
}