import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { LocaleProvider } from './i18n/LocaleContext';
import { useLocale } from './i18n/useLocale';
import { springs } from './lib/motion';

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, springs.scroll);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#FD6F00]"
    />
  );
}

function PortfolioPage() {
  const { t } = useLocale();
  const [contactMessage, setContactMessage] = useState('');

  const handleRequestCv = () => {
    setContactMessage(t.contact.cvPrefillMessage);
    const contactEl = document.getElementById('contactme');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus();
    }, 350);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D] text-[#F5F5F7]">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FD6F00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0D]"
      >
        {t.meta.skipToContent}
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero onRequestCv={handleRequestCv} />
        <Marquee />
        <Services />
        <About />
        <Portfolio />
        <Contact message={contactMessage} onMessageChange={setContactMessage} />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleProvider>
        <PortfolioPage />
      </LocaleProvider>
    </MotionConfig>
  );
}
