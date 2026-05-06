import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Vikram Singh',
    role: 'Business Consultant',
    text: 'Urban Spice has redefined fine dining in Jaipur. The Wagyu burger is a revelation, and the atmosphere is perfectly sophisticated for client meetings.',
    stars: 5,
    avatar: '/images/profiles/customer1.png'
  },
  {
    id: 2,
    name: 'Ananya Sharma',
    role: 'Lifestyle Influencer',
    text: 'The most photogenic and delicious food in the city! Every dish at Urban Spice is a work of art. The Saffron Pistachio Bliss is an absolute must-try.',
    stars: 5,
    avatar: '/images/profiles/customer2.png'
  },
  {
    id: 3,
    name: 'Rajesh & Meena Mehta',
    role: 'Food Enthusiasts',
    text: 'We have visited top restaurants across the globe, but the flavors at Urban Spice are truly unique. The fusion of global techniques with local essence is masterful.',
    stars: 5,
    avatar: '/images/profiles/customer3.png'
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="section-padding bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-premium-gold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl"
          >
            What Our <span className="italic text-premium-gold">Guests</span> Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass p-10 relative"
            >
              <Quote className="absolute top-6 right-6 text-premium-gold/20" size={40} />
              
              <div className="flex mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={16} className="text-premium-gold fill-premium-gold" />
                ))}
              </div>

              <p className="text-gray-400 italic mb-8 font-light leading-relaxed">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border border-premium-gold/30"
                />
                <div>
                  <h4 className="font-serif text-white">{review.name}</h4>
                  <p className="text-premium-gold text-xs uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
