import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import About from './components/About';
import Stats from './components/Stats';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Stats />
      <Services />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  );
}
