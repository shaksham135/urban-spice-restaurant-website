import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = [
  {
    id: 1,
    name: 'Truffle & Gold Pizza',
    price: '₹1,250',
    description: 'Wood-fired crust topped with black truffle, edible gold flakes, and buffalo mozzarella.',
    category: 'Pizza',
    image: '/images/menu/pizza.png'
  },
  {
    id: 2,
    name: 'Wild Mushroom Tagliatelle',
    price: '₹850',
    description: 'Handmade pasta in a creamy porcini sauce with shaved parmesan and fresh herbs.',
    category: 'Pasta',
    image: '/images/menu/pasta.png'
  },
  {
    id: 3,
    name: 'Urban Wagyu Burger',
    price: '₹1,450',
    description: 'Aged Wagyu beef, caramelized onions, truffle aioli on a toasted brioche bun.',
    category: 'Burger',
    image: '/images/menu/burger.png'
  },
  {
    id: 4,
    name: 'Saffron Pistachio Bliss',
    price: '₹650',
    description: 'A delicate fusion of saffron-infused cream and roasted pistachios on a biscuit base.',
    category: 'Dessert',
    image: '/images/menu/dessert.png'
  },
];

const categories = ['All', 'Pizza', 'Pasta', 'Burger', 'Dessert'];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMenu = activeCategory === 'All' 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-premium-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-premium-gold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Specialties
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl"
          >
            Our <span className="italic">Signature</span> Menu
          </motion.h2>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-xs uppercase tracking-widest transition-all duration-300 border ${
                activeCategory === cat 
                ? 'border-premium-gold bg-premium-gold text-black' 
                : 'border-white/10 text-gray-400 hover:border-premium-gold/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-dark overflow-hidden group"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white group-hover:text-premium-gold transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-premium-gold font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
