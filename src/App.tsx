import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import HeroSlide from "./components/hero/HeroSlide";
import { heroSlides } from "./data/heroSlides";

function App() {
  return (
    <>
      <Header />
      <main className="pt-header">
        <Hero />
      </main>
      <Footer />
    </>
  );
}

export default App;
