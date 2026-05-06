import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-premium-dark">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div>
            <span className="text-premium-gold uppercase tracking-[0.3em] text-sm mb-4 block">Connect</span>
            <h2 className="text-4xl md:text-6xl mb-6 italic">Visit Us</h2>
            <p className="text-gray-400 font-light max-w-md">
              Experience the pinnacle of fine dining in the heart of Jaipur. 
              We recommend making a reservation at least 24 hours in advance.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 glass flex items-center justify-center shrink-0">
                <MapPin className="text-premium-gold" size={20} />
              </div>
              <div>
                <h4 className="text-white uppercase tracking-widest text-xs mb-2">Location</h4>
                <p className="text-gray-400 font-light">45 Luxury Lane, Malviya Nagar<br />Jaipur, Rajasthan 302017</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 glass flex items-center justify-center shrink-0">
                <Phone className="text-premium-gold" size={20} />
              </div>
              <div>
                <h4 className="text-white uppercase tracking-widest text-xs mb-2">Reservations</h4>
                <p className="text-gray-400 font-light">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 glass flex items-center justify-center shrink-0">
                <Mail className="text-premium-gold" size={20} />
              </div>
              <div>
                <h4 className="text-white uppercase tracking-widest text-xs mb-2">Email</h4>
                <p className="text-gray-400 font-light">contact@urbanspice.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10"
        >
          <h3 className="text-2xl font-serif mb-8">Send a Message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-premium-gold transition-colors text-white font-light"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-premium-gold transition-colors text-white font-light"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-premium-gold transition-colors text-white font-light"
            />
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-premium-gold transition-colors text-white font-light resize-none"
            />
            <button type="submit" className="btn-premium w-full">
              Send Reservation Request
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
