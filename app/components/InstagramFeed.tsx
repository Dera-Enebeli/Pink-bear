'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const placeholderImages = [
  { id: 1, color: '#FFD4DD', emoji: '☕' },
  { id: 2, color: '#D4F0F0', emoji: '🥞' },
  { id: 3, color: '#E8D4FF', emoji: '🧋' },
  { id: 4, color: '#FFF5E6', emoji: '🥗' },
  { id: 5, color: '#AED581', emoji: '🍰' },
  { id: 6, color: '#E7B1AE', emoji: '🍓' },
];

export default function InstagramFeed() {
  return (
    <section className="py-12 lg:py-20 bg-white relative overflow-hidden">
      {/* Pink Bear decorations */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute left-8 top-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={60}
          height={60}
          className="w-14 h-14 object-contain opacity-30"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute right-8 bottom-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={70}
          height={70}
          className="w-16 h-16 object-contain opacity-25"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-pink-dark mb-4">
            Follow Us @pinkbear_ng
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Stay updated with our latest treats and vibes
          </p>
          
          <a
            href="https://instagram.com/pinkbear_ng"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pink-dark font-semibold hover:underline"
          >
            <InstagramIcon className="w-6 h-6" />
            <span>@pinkbear_ng</span>
          </a>
        </motion.div>

        {/* Instagram Grid - Using placeholders with live link */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {placeholderImages.map((item, index) => (
            <motion.a
              key={item.id}
              href="https://instagram.com/pinkbear_ng"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? 3 : -3 }}
              className="aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer relative"
              style={{ backgroundColor: item.color }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl">{item.emoji}</span>
              </div>
              <div className="absolute inset-0 bg-pink-dark/0 hover:bg-pink-dark/20 transition-colors flex items-center justify-center">
                <InstagramIcon className="w-8 h-8 text-white opacity-0 hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com/pinkbear_ng"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-dark to-pink text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
          >
            <InstagramIcon className="w-5 h-5" />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}
