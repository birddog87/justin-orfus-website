'use client';

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaTimes } from 'react-icons/fa';

export default function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Sample gallery images - in a real app, you'd probably fetch these from a CMS or API
  const galleryImages = [
    {
      src: '/images/gallery/justin-gallery-1.jpg',
      alt: 'Justin hosting a corporate event',
      category: 'Corporate'
    },
    {
      src: '/images/gallery/justin-gallery-2.jpg',
      alt: 'Justin at a wedding reception',
      category: 'Wedding'
    },
    {
      src: '/images/gallery/justin-gallery-3.jpg',
      alt: 'Justin hosting a charity gala',
      category: 'Charity'
    },
    {
      src: '/images/gallery/justin-gallery-4.jpg',
      alt: 'Justin interviewing a celebrity',
      category: 'Interview'
    },
    {
      src: '/images/gallery/justin-gallery-5.jpg',
      alt: 'Justin at a sports event',
      category: 'Sports'
    },
    {
      src: '/images/gallery/justin-gallery-6.jpg',
      alt: 'Justin hosting a game show',
      category: 'Entertainment'
    },
    {
      src: '/images/gallery/justin-gallery-7.jpg',
      alt: 'Justin at a corporate award ceremony',
      category: 'Corporate'
    },
    {
      src: '/images/gallery/justin-gallery-8.jpg',
      alt: 'Justin hosting a panel discussion',
      category: 'Corporate'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <section ref={ref} className="py-20 bg-gray-50 dark:bg-dark-light overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Photo <span className="text-primary">Gallery</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              In over 20 years of hosting, Justin has had the pleasure of interacting 
              with many notable athletes and celebrities
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                variants={item}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => openModal(image)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  style={{objectFit: "cover"}}
                  className="transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <span className="inline-block px-3 py-1 bg-accent text-white text-xs rounded-full mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-white text-sm md:text-base">{image.alt}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full h-auto max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 text-white bg-dark/50 hover:bg-dark rounded-full p-2 z-10"
                onClick={closeModal}
              >
                <FaTimes size={24} />
              </button>
              <div className="relative w-full h-[80vh]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  style={{objectFit: "contain"}}
                />
              </div>
              <div className="mt-4 bg-dark/80 p-4 rounded-lg">
                <p className="text-white text-center">{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
