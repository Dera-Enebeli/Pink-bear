'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const galleryImages = [
  { id: 1, color: '#FFD4DD', aspect: 'square' },
  { id: 2, color: '#D4F0F0', aspect: 'square' },
  { id: 3, color: '#E8D4FF', aspect: 'square' },
  { id: 4, color: '#FFF5E6', aspect: 'square' },
  { id: 5, color: '#E7B1AE', aspect: 'square' },
  { id: 6, color: '#AED581', aspect: 'square' },
];

export default function FoodGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-12 lg:py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-pink-dark mb-3 lg:mb-4">
            Our Food Gallery
          </h2>
          <p className="text-base lg:text-lg text-gray-600">
            A visual feast of our delicious offerings
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative aspect-square rounded-xl lg:rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              style={{ backgroundColor: image.color }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl lg:text-4xl">🍽️</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 lg:mt-12"
        >
          <a
            href="https://instagram.com/pinkbear_ng"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pink-dark font-semibold hover:underline"
          >
            <span>Follow us on Instagram</span>
            <span>@pinkbear_ng</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
