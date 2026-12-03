import { MotionConfig } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LayerStack from "./components/LayerStack";
import Marquee from "./components/Marquee";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import { useLenis } from "./hooks/useLenis";

function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <Header />
        <main>
          <Hero />
          <LayerStack />
          <Marquee />
          <Experience />
          <Projects />
          <About />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
