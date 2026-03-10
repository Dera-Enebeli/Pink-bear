'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/2348167102465?text=Hi! I would like to order from Pink Bear Café', '_blank');
  };

  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-b from-cream via-pink/10 to-cream pt-16 lg:pt-0">
      {/* Background blobs - mobile optimized */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -top-20 -right-10 w-48 h-48 bg-pastel-pink rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 5, delay: 1 }}
          className="absolute -bottom-10 -left-10 w-40 h-40 bg-pastel-purple rounded-full blur-3xl" 
        />
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-20 relative z-10">
        
        {/* MOBILE VIEW - Creative centered design */}
        <div className="lg:hidden flex flex-col items-center">
          {/* Main bouncing logo with effects */}
          <div className="relative mb-6">
            {/* Sparkle effects around logo */}
            <motion.span
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0 }}
              className="absolute -top-2 -left-2 text-xl"
            >✨</motion.span>
            <motion.span
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              className="absolute -top-1 -right-1 text-lg"
            >💖</motion.span>
            <motion.span
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              className="absolute -bottom-1 left-0 text-lg"
            >☀️</motion.span>
            
            {/* Main bouncing bear */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Image 
                src="/pink-logo.png" 
                alt="Pink Bear Café" 
                width={180}
                height={180}
                className="w-40 h-40 object-contain drop-shadow-lg"
              />
            </motion.div>
          </div>

          {/* Tagline with cute animation */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-pink-dark text-center mb-2"
          >
            Pink Bear Café
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base text-gray-600 text-center mb-6"
          >
            Your cozy brunch spot in Abuja 🐻
          </motion.p>

          {/* Floating food emojis around content */}
          <div className="flex justify-center gap-4 mb-6">
            <motion.span
              animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="text-2xl"
            >🥞</motion.span>
            <motion.span
              animate={{ y: [0, -10, 0], rotate: [0, -15, 15, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
              className="text-2xl"
            >🧋</motion.span>
            <motion.span
              animate={{ y: [0, -8, 0], rotate: [0, 12, -12, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, delay: 1 }}
              className="text-2xl"
            >☕</motion.span>
            <motion.span
              animate={{ y: [0, -12, 0], rotate: [0, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, delay: 1.5 }}
              className="text-2xl"
            >🍰</motion.span>
          </div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-3 w-full max-w-xs"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full py-3.5 bg-pink-dark text-white font-semibold rounded-full shadow-lg flex items-center justify-center gap-2"
            >
              <span>📋</span> View Menu
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleWhatsApp}
              className="w-full py-3.5 bg-green text-white font-semibold rounded-full shadow-lg flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Order on WhatsApp
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-8"
          >
            <div className="w-6 h-10 border-2 border-pink-dark/50 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-pink-dark/50 rounded-full" />
            </div>
          </motion.div>
        </div>

        {/* DESKTOP VIEW - Original split layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="inline-block mb-4"
            >
              <Image 
                src="/pink-logo.png" 
                alt="Pink Bear Café Logo" 
                width={120} 
                height={120}
                className="w-32 h-32 object-contain"
              />
            </motion.div>
            
            <h1 className="text-7xl font-bold text-pink-dark mb-4">
              Pink Bear Café
            </h1>
            
            <p className="text-2xl text-gray-700 mb-8 font-medium">
              Your cozy brunch spot in Abuja
            </p>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-pink-dark text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                View Menu
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, rotate: [0, 3, -3, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsApp}
                className="px-8 py-4 bg-green text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Order on WhatsApp
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Floating Illustrations */}
          <div className="relative h-[600px]">
            <FloatingElement delay={0} className="absolute top-10 left-10">
              <TomatoIcon className="w-20 h-20" />
            </FloatingElement>
            
            <FloatingElement delay={1} className="absolute top-20 right-10">
              <MushroomIcon className="w-16 h-16" />
            </FloatingElement>
            
            <FloatingElement delay={2} className="absolute bottom-32 left-20">
              <CoffeeCupIcon className="w-24 h-24" />
            </FloatingElement>
            
            <FloatingElement delay={0.5} className="absolute bottom-20 right-20">
              <LeafIcon className="w-14 h-14" />
            </FloatingElement>

            <FloatingElement delay={1.5} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <BubbleTeaIcon className="w-32 h-32" />
            </FloatingElement>

            {/* Pink Bear mascot center */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Image 
                src="/pink-logo.png" 
                alt="Pink Bear Mascot" 
                width={250}
                height={250}
                className="w-64 h-64 object-contain animate-bounce"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Desktop scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-pink-dark rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-pink-dark rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

// Components
function FloatingElement({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

function TomatoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none">
      <path d="M40 10 L45 25 L40 20 L35 25 Z" fill="#7CB342" />
      <circle cx="40" cy="50" r="28" fill="#E74C3C" />
      <circle cx="32" cy="42" r="6" fill="#FFFFFF" opacity="0.3" />
    </svg>
  );
}

function MushroomIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="35" rx="30" ry="25" fill="#E8D4FF" />
      <rect x="32" y="55" width="16" height="20" rx="4" fill="#FFF5E6" />
    </svg>
  );
}

function CoffeeCupIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none">
      <path d="M15 25 L15 65 Q15 70 20 70 L55 70 Q60 70 60 65 L60 25" fill="#FFFFFF" stroke="#A34745" strokeWidth="2" />
      <ellipse cx="37.5" cy="25" rx="22.5" ry="8" fill="#6F4E37" />
      <path d="M60 35 Q68 35 68 45 Q68 55 60 55" stroke="#A34745" strokeWidth="3" fill="none" />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" fill="none">
      <path d="M30 55 Q10 35 10 20 Q10 5 30 5 Q50 5 50 20 Q50 35 30 55" fill="#AED581" />
    </svg>
  );
}

function BubbleTeaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 100" fill="none">
      <path d="M20 30 L20 85 Q20 90 25 90 L55 90 Q60 90 60 85 L60 30" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <ellipse cx="40" cy="30" rx="20" ry="10" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <circle cx="30" cy="50" r="6" fill="#A34745" opacity="0.8" />
      <circle cx="45" cy="55" r="5" fill="#A34745" opacity="0.8" />
      <rect x="18" y="15" width="8" height="20" rx="2" fill="#7CB342" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
