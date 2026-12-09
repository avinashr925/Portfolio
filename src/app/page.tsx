import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import SelectedWork from '@/components/sections/SelectedWork';
import HowIWork from '@/components/sections/HowIWork';
import Proof from '@/components/sections/Proof';
import AboutEducation from '@/components/sections/AboutEducation';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <HowIWork />
        <Proof />
        <AboutEducation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
