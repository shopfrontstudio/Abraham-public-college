import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Approach from "./components/Approach";
import Admissions from "./components/Admissions";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ContactBar from "./components/ContactBar";
import { IntroProvider } from "./lib/intro";
import { useAnchorScroll } from "./lib/use-anchor-scroll";

function App() {
  useAnchorScroll();

  return (
    <IntroProvider>
      <div className="min-h-screen bg-cream">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <About />
          <Approach />
          <Admissions />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <ContactBar />
      </div>
    </IntroProvider>
  );
}

export default App;
