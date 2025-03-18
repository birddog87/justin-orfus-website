'use client';

import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function SocialLinks({ className = "" }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className={`flex space-x-4 ${className}`}
    >
      <a
        href="https://www.linkedin.com/in/justinorfus"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#0077b5] flex items-center justify-center text-white hover:opacity-80 transition-opacity duration-300"
        aria-label="LinkedIn"
      >
        <FaLinkedin size={18} />
      </a>

      <a
        href="https://x.com/theorfman"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#1da1f2] flex items-center justify-center text-white hover:opacity-80 transition-opacity duration-300"
        aria-label="X (Twitter)"
      >
        <FaTwitter size={18} />
      </a>

      <a
        href="https://www.instagram.com/manonthemic/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#e1306c] flex items-center justify-center text-white hover:opacity-80 transition-opacity duration-300"
        aria-label="Instagram"
      >
        <FaInstagram size={18} />
      </a>
    </motion.div>
  );
}
