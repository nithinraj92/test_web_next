import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '@/components/Projects';
import Quote from '@/components/Quote';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Services />
      <Projects />
      <Quote />
      <Team />
      <Testimonials />
    </>
  );
}