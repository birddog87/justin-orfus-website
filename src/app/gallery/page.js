'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaTimes } from 'react-icons/fa';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Reveal animations for elements as they come into view
    const handleIntersection = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1
    });

    document.querySelectorAll('.reveal').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Gallery images using Justin's actual photos
  const galleryImages = [
    {
      src: '/images/gallery/_99A4975.jpg',
      alt: 'Justin Orfus professional photo',
      category: 'portrait'
    },
    {
      src: '/images/gallery/32.jpg',
      alt: 'Justin Orfus',
      category: 'portrait'
    },
    {
      src: '/images/gallery/1450043_10153600213795722_770811968_n.jpg',
      alt: 'Justin at event',
      category: 'events'
    },
    {
      src: '/images/gallery/Air+Miles.jpg',
      alt: 'Justin at Air Miles event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/image1.jpeg',
      alt: 'Justin professional image',
      category: 'portrait'
    },
    {
      src: '/images/gallery/IMG_7882.jpg',
      alt: 'Justin professional headshot',
      category: 'portrait'
    },
    {
      src: '/images/gallery/JustinOrfus_StilettoRun.jpg',
      alt: 'Justin at Stiletto Run charity event',
      category: 'charity'
    },
    {
      src: '/images/gallery/JustinOrfus-CapitalOne.jpg',
      alt: 'Justin at Capital One event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-ChinPicnic.jpg',
      alt: 'Justin at Chin Picnic',
      category: 'entertainment'
    },
    {
      src: '/images/gallery/JustinOrfus-Coke.jpg',
      alt: 'Justin at Coca-Cola event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-Leafs3.jpg',
      alt: 'Justin at Toronto Maple Leafs event',
      category: 'sports'
    },
    {
      src: '/images/gallery/JustinOrfus-Leafs5.jpg',
      alt: 'Justin hosting Toronto Maple Leafs',
      category: 'sports'
    },
    {
      src: '/images/gallery/JustinOrfus-Listerine.jpg',
      alt: 'Justin at Listerine event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-Nike.jpg',
      alt: 'Justin at Nike event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-RogersChompStomp.jpg',
      alt: 'Justin at Rogers Chomp Stomp event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-SponsorshipForum.jpg',
      alt: 'Justin at Sponsorship Forum',
      category: 'corporate'
    },
    {
      src: '/images/gallery/JustinOrfus-TFC3.jpg',
      alt: 'Justin at Toronto FC event',
      category: 'sports'
    },
    {
      src: '/images/gallery/JustinOrfus-TorontoStar.jpg',
      alt: 'Justin with Toronto Star',
      category: 'media'
    },
    {
      src: '/images/gallery/JustinOrfus-TridentSplashman.jpg',
      alt: 'Justin at Trident event',
      category: 'corporate'
    },
    {
      src: '/images/gallery/Kinder.jpg',
      alt: 'Justin at Kinder event',
      category: 'corporate'
    }
  ];

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const filterButtons = [
    { value: 'all', label: 'All' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'sports', label: 'Sports' },
    { value: 'charity', label: 'Charity' },
    { value: 'portrait', label: 'Portrait' },
    { value: 'media', label: 'Media' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'events', label: 'Events' }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/gallery/_99A4975.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display"
            >
              Photo <span className="text-accent">Gallery</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-20 h-1 bg-accent mx-auto rounded-full mb-8"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl leading-relaxed mb-10"
            >
              In over 20 years of hosting, Justin has had the pleasure of interacting with many notable 
              athletes and celebrities while working with prestigious brands and clients
            </motion.p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          {mounted && (
            <>
              {/* Filter Buttons */}
              <div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
                {filterButtons.map((btn) => (
                  <button
                    key={btn.value}
                    onClick={() => setFilter(btn.value)}
                    className={`px-4 py-2 rounded-full transition-all duration-300 ${
                      filter === btn.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 dark:bg-dark-light text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* Gallery Grid */}
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 reveal reveal-delay-1"
              >
                <AnimatePresence>
                  {filteredImages.map((image, index) => (
                    <motion.div
                      key={image.src}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5 }}
                      className="relative h-64 rounded-lg overflow-hidden shadow-lg cursor-pointer group"
                      onClick={() => openModal(image)}
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        style={{ objectFit: "cover" }}
                        className="transition-all duration-500 group-hover:scale-110"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-4 w-full">
                          <span className="inline-block px-3 py-1 bg-accent text-white text-xs rounded-full mb-2 capitalize">
                            {image.category}
                          </span>
                          <h3 className="text-white text-sm md:text-base">{image.alt}</h3>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </section>

      {/* Celebrity Spotlight Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Celebrity <span className="text-primary">Spotlight</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Justin has had the opportunity to work with many notable celebrities
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 reveal reveal-delay-1">
            {[
              { src: '/images/spotlight/JustinOrfus_BenAffleck.jpg', name: 'Ben Affleck' },
              { src: '/images/spotlight/JustinOrfus_MichaelJFox.jpg', name: 'Michael J. Fox' },
              { src: '/images/spotlight/JustinOrfus_ConanOBrian.jpg', name: 'Conan O\'Brien' },
              { src: '/images/spotlight/JustinOrfus_WillArnett.jpg', name: 'Will Arnett' },
              { src: '/images/spotlight/JustinOrfus_EugeneLevy.jpg', name: 'Eugene Levy' },
              { src: '/images/spotlight/JustinOrfus_RichardSimmons.jpg', name: 'Richard Simmons' },
              { src: '/images/spotlight/JustinOrfus_ShawnMendes.jpg', name: 'Shawn Mendes' },
              { src: '/images/spotlight/JustinOrfus_ArleneDickinson.jpg', name: 'Arlene Dickinson' }
            ].map((celeb, index) => (
              <div key={index} className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
                <Image
                  src={celeb.src}
                  alt={`Justin with ${celeb.name}`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-all duration-500 group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/40 to-transparent flex items-end">
                  <div className="p-4 w-full">
                    <h3 className="text-white text-lg font-medium">{celeb.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Legends Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Sports <span className="text-primary">Legends</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Justin has worked with many sports icons throughout his career
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 reveal reveal-delay-1">
            {[
              { src: '/images/spotlight/JustinOrfus_JoeCarter.jpg', name: 'Joe Carter' },
              { src: '/images/spotlight/JustinOrfus_GordieHowe.jpg', name: 'Gordie Howe' },
              { src: '/images/spotlight/JustinOrfus_ChrisChelios.jpg', name: 'Chris Chelios' },
              { src: '/images/spotlight/JustinOrfus_JohnnyBower.jpg', name: 'Johnny Bower' },
              { src: '/images/spotlight/JustinOrfus_DonCherry.jpg', name: 'Don Cherry' },
              { src: '/images/spotlight/JustinOrfus_Bautista.jpg', name: 'Jose Bautista' }
            ].map((celeb, index) => (
              <div key={index} className="relative h-64 rounded-lg overflow-hidden shadow-lg group">
                <Image
                  src={celeb.src}
                  alt={`Justin with ${celeb.name}`}
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-all duration-500 group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/40 to-transparent flex items-end">
                  <div className="p-4 w-full">
                    <h3 className="text-white text-lg font-medium">{celeb.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                  unoptimized
                />
              </div>
              <div className="mt-4 bg-dark/80 p-4 rounded-lg">
                <p className="text-white text-center">{selectedImage.alt}</p>
                <p className="text-accent text-center text-sm mt-1 capitalize">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
