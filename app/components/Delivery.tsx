'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Delivery() {
  const handleOrder = () => {
    window.open('https://wa.me/2348167102465?text=Hi! I would like to order for delivery from Pink Bear Café', '_blank');
  };

  return (
    <section className="py-12 lg:py-20 bg-pink-dark text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 text-5xl lg:text-9xl">🛵</div>
        <div className="absolute bottom-4 right-4 text-4xl lg:text-8xl">📦</div>
      </div>

      {/* Pink Bear decoration */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-10 left-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={120}
          height={120}
          className="w-28 h-28 object-contain opacity-50"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute bottom-10 right-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={100}
          height={100}
          className="w-24 h-24 object-contain opacity-40"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <h2 className="text-3xl lg:text-7xl font-bold mb-4 lg:mb-6">
                Yes, we deliver! 🛵
              </h2>
            </motion.div>
            
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              Fresh food delivered to your doorstep. 
              Order through WhatsApp and we&apos;ll bring the tasty to you!
            </p>

            <motion.button
              whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0] }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOrder}
              className="px-10 py-5 bg-white text-pink-dark text-xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-3"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Order via WhatsApp
            </motion.button>
          </motion.div>

          {/* Right - Moving Scooter with Pink Bear */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              animate={{
                x: [0, 30, -20, 10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: 'easeInOut',
              }}
              className="flex justify-center items-end"
            >
              <div className="relative">
                <ScooterIcon className="w-64 h-64 lg:w-80 lg:h-80" />
                {/* Small Pink Bear on scooter */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Image 
                    src="/pink-logo.png" 
                    alt="" 
                    width={50}
                    height={50}
                    className="w-12 h-12 object-contain"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-10 left-10 text-4xl"
            >
              🍕
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
              className="absolute top-20 right-10 text-4xl"
            >
              🍔
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
              className="absolute bottom-20 left-20 text-4xl"
            >
              🍟
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2.2, delay: 1.5 }}
              className="absolute bottom-10 right-20 text-4xl"
            >
              🧋
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ScooterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 150" fill="none">
      {/* Wheels */}
      <circle cx="50" cy="120" r="25" fill="#111111" stroke="#333" strokeWidth="3" />
      <circle cx="50" cy="120" r="10" fill="#666" />
      <circle cx="150" cy="120" r="25" fill="#111111" stroke="#333" strokeWidth="3" />
      <circle cx="150" cy="120" r="10" fill="#666" />
      
      {/* Body */}
      <path d="M30 95 L80 60 L140 60 L160 80 L160 100 L30 100 Z" fill="#E7B1AE" stroke="#A34745" strokeWidth="3" />
      
      {/* Front */}
      <path d="M140 60 L155 45 L170 45 L170 65" stroke="#A34745" strokeWidth="3" fill="none" />
      
      {/* Handle */}
      <path d="M155 45 L155 30" stroke="#A34745" strokeWidth="4" />
      <circle cx="155" cy="25" r="8" fill="#A34745" />
      
      {/* Seat */}
      <ellipse cx="70" cy="60" rx="25" ry="10" fill="#A34745" />
      
      {/* Delivery box */}
      <rect x="90" y="35" width="40" height="25" rx="3" fill="#FFFFFF" stroke="#A34745" strokeWidth="2" />
      <text x="110" y="52" fontSize="10" fill="#A34745" fontWeight="bold">PINK</text>
      <text x="108" y="60" fontSize="8" fill="#A34745">BEAR</text>
    </svg>
  );
}
