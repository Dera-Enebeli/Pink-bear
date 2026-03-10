'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

type Category = 'breakfast' | 'brunch' | 'coffee' | 'bubble-tea';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
}

const menuData: Record<Category, MenuItem[]> = {
  breakfast: [
    { id: 'b1', name: 'Pancake Stack', description: 'Fluffy pancakes with maple syrup & butter', price: '₦3,500' },
    { id: 'b2', name: 'Avocado Toast', description: 'Sourdough with smashed avocado & poached egg', price: '₦4,200' },
    { id: 'b3', name: 'Full English', description: 'Eggs, bacon, sausage, beans, toast', price: '₦5,500' },
    { id: 'b4', name: 'French Toast', description: 'Brioche with cinnamon & fresh fruits', price: '₦3,800' },
  ],
  brunch: [
    { id: 'br1', name: 'Bear\'s Special', description: 'Our signature brunch platter', price: '₦6,500' },
    { id: 'br2', name: 'Acai Bowl', description: 'Fresh acai with granola & tropical fruits', price: '₦4,800' },
    { id: 'br3', name: 'Salmon Bagel', description: 'Smoked salmon with cream cheese', price: '₦5,200' },
    { id: 'br4', name: 'Eggs Benedict', description: 'Poached eggs with hollandaise sauce', price: '₦5,800' },
  ],
  coffee: [
    { id: 'c1', name: 'Classic Latte', description: 'Espresso with steamed milk', price: '₦1,800' },
    { id: 'c2', name: 'Cappuccino', description: 'Equal parts espresso, milk, foam', price: '₦1,700' },
    { id: 'c3', name: 'Iced Coffee', description: 'Cold brew with your choice of milk', price: '₦2,000' },
    { id: 'c4', name: 'Mocha', description: 'Espresso with chocolate & whipped cream', price: '₦2,200' },
  ],
  'bubble-tea': [
    { id: 'bt1', name: 'Classic Milk Tea', description: 'Premium tea with milk & tapioca', price: '₦2,500' },
    { id: 'bt2', name: 'Taro Milk Tea', description: 'Taro root flavored with milk', price: '₦2,800' },
    { id: 'bt3', name: 'Strawberry Tea', description: 'Fresh strawberry with tea base', price: '₦2,800' },
    { id: 'bt4', name: 'Brown Sugar Boba', description: 'Caramel brown sugar with cheese foam', price: '₦3,200' },
  ],
};

const categories: { key: Category; label: string; emoji: string }[] = [
  { key: 'breakfast', label: 'Breakfast', emoji: '🥞' },
  { key: 'brunch', label: 'Brunch', emoji: '🥗' },
  { key: 'coffee', label: 'Coffee', emoji: '☕' },
  { key: 'bubble-tea', label: 'Bubble Tea', emoji: '🧋' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>('breakfast');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <section id="menu" className="py-12 lg:py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-40 h-40 lg:w-64 lg:h-64 bg-pastel-pink rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="absolute bottom-0 right-0 w-48 h-48 lg:w-80 lg:h-80 bg-pastel-blue rounded-full translate-x-1/2 translate-y-1/2 opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 lg:mb-12"
        >
          <h2 className="text-3xl lg:text-6xl font-bold text-pink-dark mb-3 lg:mb-4">
            Our Menu
          </h2>
          <p className="text-base lg:text-lg text-gray-600">
            Tap to explore our delicious offerings
          </p>
        </motion.div>

        {/* Category Tabs - scrollable on mobile */}
        <div className="flex overflow-x-auto gap-2 lg:gap-4 mb-8 lg:mb-12 justify-start lg:justify-center pb-2 px-2 scrollbar-hide">
          {categories.map((category) => (
            <motion.button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 lg:px-6 lg:py-3 rounded-full font-semibold text-sm lg:text-lg flex items-center gap-1 lg:gap-2 whitespace-nowrap transition-all ${
                activeCategory === category.key
                  ? 'bg-pink-dark text-white shadow-lg'
                  : 'bg-cream text-pink-dark hover:bg-pink hover:text-white'
              }`}
            >
              <span>{category.emoji}</span>
              <span className="hidden sm:inline">{category.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="grid gap-4 lg:gap-6 max-w-4xl mx-auto"
        >
          {menuData[activeCategory].map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                whileTap={{ scale: 0.98 }}
                onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                className="bg-cream rounded-xl lg:rounded-2xl p-4 lg:p-6 cursor-pointer shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base lg:text-xl font-bold text-pink-dark mb-1">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-xs lg:text-sm line-clamp-2">
                      {expandedItem === item.id ? item.description : item.description}
                    </p>
                  </div>
                  <span className="text-sm lg:text-lg font-bold text-pink-dark bg-white px-3 lg:px-4 py-1 rounded-full flex-shrink-0">
                    {item.price}
                  </span>
                </div>

                <AnimatePresence>
                  {expandedItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 lg:mt-4 pt-3 lg:pt-4 border-t border-pink/30"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          const message = `Hi! I'd like to order ${item.name}`;
                          window.open(`https://wa.me/2348167102465?text=${encodeURIComponent(message)}`, '_blank');
                        }}
                        className="w-full bg-green text-white py-2 lg:py-2 rounded-full font-semibold flex items-center justify-center gap-2 text-sm lg:text-base"
                      >
                        <span>Order via WhatsApp</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
