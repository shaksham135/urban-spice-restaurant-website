import React from 'react';

// Custom SVG components for brand icons removed in lucide-react 1.0+
const InstagramIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const TwitterIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const Footer = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <a href="#" className="text-3xl font-serif font-bold text-premium-gold mb-8 tracking-[0.2em] uppercase">
          URBAN SPICE
        </a>
        
        <div className="flex space-x-8 mb-10">
          <a href="#" className="text-gray-500 hover:text-premium-gold transition-colors">
            <InstagramIcon size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-premium-gold transition-colors">
            <FacebookIcon size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-premium-gold transition-colors">
            <TwitterIcon size={20} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mb-10 text-xs uppercase tracking-[0.2em] text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Gift Cards</a>
          <a href="#" className="hover:text-white transition-colors">Careers</a>
        </div>

        <p className="text-gray-600 text-[10px] uppercase tracking-[0.3em] text-center">
          © {new Date().getFullYear()} URBAN SPICE JAIPUR. CRAFTED BY THE LUXURY GROUP.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
