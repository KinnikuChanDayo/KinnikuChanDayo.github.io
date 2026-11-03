import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Games } from "./components/Games";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Schedule } from "./components/Schedule";
import { Socials } from "./components/Socials";
import { Support } from "./components/Support";
import { Videos } from "./components/Videos";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">本文へスキップ</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Schedule />
        <Games />
        <Videos />
        <Socials />
        <Support />
      </main>
      <Footer />
    </>
  );
}
