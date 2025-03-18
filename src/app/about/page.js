'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaTheaterMasks, FaMusic, FaMicrophone, FaHeadset, FaChartLine } from 'react-icons/fa';
import SocialLinks from '@/components/SocialLinks';

export default function AboutPage() {
  useEffect(() => {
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

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/spotlight/justin-stage.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/90" />
        
        <div className="container mx-auto px-4 relative z-0">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display"
            >
              About Justin <span className="text-accent">Orfus</span>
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
              Standing at a mere 6'8", Justin Orfus quite literally has a larger-than-life personality that will engage any audience.
              With more than 20 years of hosting experience, Justin is a premiere, polished, and professional emcee.
            </motion.p>
            
            <SocialLinks className="justify-center" />
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <div className="relative h-[600px] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/spotlight/justin-full.jpg"
                  alt="Justin Orfus - Professional Emcee"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="reveal reveal-delay-1">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">
                  The <span className="text-primary">Man</span> on the Mic
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  Justin Orfus brings over two decades of professional hosting experience to every event. 
                  He has the unique ability to connect with intimate audiences of less than 20 or crowds 
                  as large as 20,000 – all with ease, enthusiasm and a dose of awesome!
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  As an emcee for corporate events, panel discussions and charity functions, Justin has 
                  embraced the opportunity to work with and represent some of Canada's most notable brands 
                  such as PlayStation, Rogers, Harvey's, Samsung and the NFL.
                </p>
              </div>
              
              <div className="reveal reveal-delay-2">
                <h3 className="text-2xl font-semibold mb-4 font-display">Education & Training</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-full mr-4">
                      <FaGraduationCap className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="font-medium">Carleton University</h4>
                      <p className="text-gray-600 dark:text-gray-300">Bachelor's Degree</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-full mr-4">
                      <FaHeadset className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="font-medium">Humber College</h4>
                      <p className="text-gray-600 dark:text-gray-300">Radio Broadcasting Program</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-full mr-4">
                      <FaTheaterMasks className="text-primary text-xl" />
                    </div>
                    <div>
                      <h4 className="font-medium">The Second City</h4>
                      <p className="text-gray-600 dark:text-gray-300">Improv and Stand-up Comedy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={ref} className="py-20 bg-gray-50 dark:bg-dark-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Professional <span className="text-primary">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Justin has extensive experience hosting a wide variety of events
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-dark rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6">
                <FaMicrophone className="text-4xl text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-display">
                In-Game Entertainment
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Justin is recognized as the in-game host entertaining fans at Toronto Maple Leaf games, 
                bringing energy and excitement to thousands of sports enthusiasts.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white dark:bg-dark rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6">
                <FaChartLine className="text-4xl text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-display">
                Corporate Events
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                From product launches to panel discussions, Justin has worked with major brands like 
                PlayStation, Rogers, Harvey's, Samsung and the NFL to create memorable corporate experiences.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-dark rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6">
                <FaMusic className="text-4xl text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-display">
                Wedding Emcee
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Justin has helped countless couples make the most of their special day, creating memorable 
                experiences that have even been featured in "Elegant Wedding" magazine and on CTV.
              </p>
            </motion.div>
          </div>
          
          <div className="mt-16 reveal">
            <div className="bg-primary rounded-lg p-8 text-white">
              <h3 className="text-2xl font-semibold mb-4 font-display text-center">
                Justin's Hosting Experience Includes:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
                {[
                  "Weddings",
                  "Charity Events",
                  "Corporate Functions",
                  "Game Shows",
                  "In-Game Entertainment",
                  "Conference Ice Breakers",
                  "Team Building Exercises",
                  "Voice Overs",
                  "Celebrity Interviews",
                  "Roasts",
                  "Panel Discussions",
                  "Auctions",
                  "Contest Chaperone",
                  "Television + Radio Bits"
                ].map((item, index) => (
                  <div key={index} className="bg-white/10 p-4 rounded-lg text-center">
                    <p className="font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white dark:bg-dark text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">
              Ready to Work with Justin?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
              If you are looking for a larger-than-life, credible and charismatic emcee for your next corporate event, 
              charity function or on the most important day of your life, you have found your man…on the mic!
            </p>
            <a 
              href="/contact" 
              className="btn-primary text-lg px-10 py-4"
            >
              Get in Touch Today
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
