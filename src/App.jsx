import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import WhyUs from './components/sections/WhyUs';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Clients from './components/sections/Clients';
import Testimonials from './components/sections/Testimonials';
import { Loader2 } from 'lucide-react';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/content.json')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load content:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!data) return <div>Error loading content.</div>;

  return (
    <div className="font-sans text-gray-900 antialiased">
      <Navbar navItems={data.site.nav} />

      <main>
        <Hero data={data.hero} />
        <About data={data.about} />
        <WhyUs data={data.whyUs} />
        <Services data={data.services} />
        <Clients data={data.clients} />
        <Testimonials data={data.testimonials} />
        <Contact data={data.contactForm} />
      </main>

      <Footer data={data.footer} />
    </div>
  );
}

export default App;
