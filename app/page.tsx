'use client';

import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import FoodGallery from './components/FoodGallery';
import Menu from './components/Menu';
import Delivery from './components/Delivery';
import VisitUs from './components/VisitUs';
import InstagramFeed from './components/InstagramFeed';
import WhatsAppButton from './components/WhatsAppButton';
import Navbar from './components/Navbar';
import { MobileMenu } from './components/Navbar';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Navbar onMenuClick={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <div className="pt-14">
        <Hero />
        <div id="about">
          <About />
        </div>
        <FoodGallery />
        <Menu />
        <Delivery />
        <div id="visit">
          <VisitUs />
        </div>
        <InstagramFeed />
      </div>
      <WhatsAppButton />
    </main>
  );
}
