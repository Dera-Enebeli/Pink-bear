'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const features = [
  { icon: BreakfastIcon, title: 'Breakfast All Day', description: 'Start your morning right, anytime!' },
  { icon: BrunchIcon, title: 'Brunch', description: 'Perfect meals for late mornings' },
  { icon: CoffeeIcon, title: 'Coffee', description: 'Hot & iced, brewed to perfection' },
  { icon: BubbleTeaIcon, title: 'Bubble Tea', description: 'Sweet & refreshing drinks' },
  { icon: GamesIcon, title: 'In-House Games', description: 'Play while you enjoy' },
  { icon: DiningIcon, title: 'Casual Dining', description: 'Relaxed & cozy atmosphere' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section className="py-12 lg:py-20 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-4 border-pink-dark rounded-full hidden lg:block" />
        <div className="absolute top-40 right-20 w-16 h-16 border-4 border-pink-dark rounded-full hidden lg:block" />
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border-4 border-pink-dark rounded-full hidden lg:block" />
        <div className="absolute bottom-40 right-1/3 w-24 h-24 border-4 border-pink-dark rounded-full hidden lg:block" />
      </div>

      {/* Floating Pink Bear decorations */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -left-8 top-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={80}
          height={80}
          className="w-20 h-20 object-contain opacity-40"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute -right-8 bottom-1/4 hidden lg:block"
      >
        <Image 
          src="/pink-logo.png" 
          alt="" 
          width={100}
          height={100}
          className="w-24 h-24 object-contain opacity-30"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-pink-dark mb-3 lg:mb-4">
            What We Offer
          </h2>
          <p className="text-base lg:text-lg text-gray-600">
            Everything you need for a perfect café experience
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-3 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              className="bg-cream rounded-2xl lg:rounded-3xl p-4 lg:p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-14 h-14 lg:w-20 lg:h-20 bg-pink rounded-full mb-3 lg:mb-4 flex items-center justify-center mx-auto"
              >
                <feature.icon className="w-7 h-7 lg:w-10 lg:h-10 text-pink-dark" />
              </motion.div>
              <h3 className="text-xl font-bold text-pink-dark mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Icons
function BreakfastIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="20" fill="#FFF5E6" stroke="#A34745" strokeWidth="2" />
      <ellipse cx="24" cy="28" rx="12" ry="6" fill="#FFD4DD" />
      <circle cx="18" cy="26" r="2" fill="#7CB342" />
      <circle cx="24" cy="25" r="2" fill="#7CB342" />
      <circle cx="30" cy="26" r="2" fill="#7CB342" />
    </svg>
  );
}

function BrunchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="10" y="20" width="28" height="20" rx="2" fill="#FFF5E6" stroke="#A34745" strokeWidth="2" />
      <path d="M14 20 L14 12 Q14 8 18 12 L18 20" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <path d="M30 20 L30 12 Q30 8 34 12 L34 20" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <circle cx="24" cy="30" r="4" fill="#A34745" />
    </svg>
  );
}

function CoffeeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <path d="M10 16 L10 38 Q10 42 14 42 L34 42 Q38 42 38 38 L38 16" fill="#FFFFFF" stroke="#A34745" strokeWidth="2" />
      <ellipse cx="24" cy="16" rx="14" ry="6" fill="#6F4E37" />
      <path d="M38 22 Q44 22 44 30 Q44 38 38 38" stroke="#A34745" strokeWidth="3" fill="none" />
    </svg>
  );
}

function BubbleTeaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <path d="M14 18 L14 40 Q14 43 17 43 L31 43 Q34 43 34 40 L34 18" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <ellipse cx="24" cy="18" rx="10" ry="5" fill="#E7B1AE" stroke="#A34745" strokeWidth="2" />
      <circle cx="20" cy="28" r="3" fill="#A34745" opacity="0.8" />
      <circle cx="26" cy="30" r="2.5" fill="#A34745" opacity="0.8" />
      <circle cx="22" cy="35" r="3.5" fill="#A34745" opacity="0.8" />
    </svg>
  );
}

function GamesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <rect x="8" y="12" width="32" height="24" rx="4" fill="#111111" stroke="#A34745" strokeWidth="2" />
      <circle cx="16" cy="24" r="4" fill="#E7B1AE" />
      <circle cx="32" cy="24" r="4" fill="#E7B1AE" />
      <path d="M24 16 L24 20 M24 28 L24 32" stroke="#E7B1AE" strokeWidth="2" />
    </svg>
  );
}

function DiningIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <path d="M12 20 L24 12 L36 20" stroke="#A34745" strokeWidth="2" fill="none" />
      <path d="M10 24 L38 24" stroke="#A34745" strokeWidth="2" />
      <path d="M14 28 L14 40" stroke="#A34745" strokeWidth="2" />
      <path d="M34 28 L34 40" stroke="#A34745" strokeWidth="2" />
      <path d="M10 40 L38 40" stroke="#A34745" strokeWidth="2" />
    </svg>
  );
}
