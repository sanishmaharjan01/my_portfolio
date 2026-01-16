import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <div className="antialiased font-['Plus_Jakarta_Sans'] selection:bg-blue-100 selection:text-blue-900">
        <Helmet>
          <title>Sanish Maharjan | ReactJS Developer</title>
          <meta name="description" content="Portfolio of Sanish Maharjan, a ReactJS Developer based in Lalitpur, Nepal." />
          <link rel="icon" type="image/jpg" href="/assets/img/1.jpg" />
        </Helmet>

        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;