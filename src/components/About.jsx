import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-premium-gold z-0" />
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Chef preparing food"
            className="relative z-10 w-full h-[600px] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-premium-gold z-0" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-premium-gold uppercase tracking-[0.3em] text-sm">Our Story</span>
          <h2 className="text-4xl md:text-6xl leading-tight">
            Crafting Culinary <br />
            <span className="italic text-premium-gold">Excellence</span> Since 2015
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed font-light">
            Founded on the principles of passion, quality, and innovation, Urban Spice has been 
            at the forefront of the gourmet dining scene in Jaipur for nearly a decade. Our journey started 
            with a simple vision: to create an atmosphere where every meal is a sensory masterpiece.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed font-light">
            Our executive chef leads a team of dedicated professionals who source only the 
            finest organic ingredients from across Rajasthan and beyond. At Urban Spice, 
            we ensure every dish tells a story of heritage, global techniques, and pure craftsmanship.
          </p>
          <div className="pt-4">
            <button className="btn-outline">Learn More</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
