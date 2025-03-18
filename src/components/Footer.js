'use client';

import Link from 'next/link';
import { FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function Footer() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer ref={ref} className="bg-dark text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <motion.div 
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeIn}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {/* Column 1: About */}
          <div>
            <div className="flex items-baseline mb-4">
              <h3 className="text-2xl font-bold font-display">Justin Orfus</h3>
              <span className="ml-2 text-sm italic text-accent">Man on the Mic</span>
            </div>
            <p className="text-gray-300 mb-4">
              With over 20 years of experience as a professional emcee, Justin brings energy, 
              charisma, and professionalism to every event he hosts.
            </p>
            <div className="flex space-x-4 text-xl">
              <a 
                href="https://www.linkedin.com/in/justinorfus" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://x.com/theorfman" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://www.instagram.com/manonthemic/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-accent">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-300 hover:text-primary transition-colors duration-300">Home</Link>
              <Link href="/about" className="text-gray-300 hover:text-primary transition-colors duration-300">About</Link>
              <Link href="/services" className="text-gray-300 hover:text-primary transition-colors duration-300">Services</Link>
              <Link href="/weddings" className="text-gray-300 hover:text-primary transition-colors duration-300">Weddings</Link>
              <Link href="/gallery" className="text-gray-300 hover:text-primary transition-colors duration-300">Gallery</Link>
              <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors duration-300">Contact</Link>
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-accent">Get in Touch</h3>
            <p className="text-gray-300 mb-4">
              Ready to take your event to the next level? Let's connect!
            </p>
            <div className="flex items-center space-x-3 mb-3">
              <FaEnvelope className="text-accent" />
              <a 
                href="mailto:justinorfus@gmail.com" 
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                justinorfus@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <FaPhone className="text-accent" />
              <a 
                href="tel:4168940153" 
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                (416) 894-0153
              </a>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Justin Orfus | Man on the Mic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
