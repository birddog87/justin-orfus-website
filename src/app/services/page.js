'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaMicrophone, FaBuilding, FaHandsHelping, FaGamepad, FaUsers } from 'react-icons/fa';

export default function ServicesPage() {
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

  // List of services
  const services = [
    {
      icon: <FaMicrophone className="text-4xl text-accent" />,
      title: "Weddings",
      description: "Make your special day unforgettable with Justin's professional emcee services that ensure a smooth, entertaining reception.",
      image: "/images/weddings/wedding.jpg"
    },
    {
      icon: <FaBuilding className="text-4xl text-accent" />,
      title: "Corporate Events",
      description: "Elevate your corporate gatherings with professional hosting that keeps your audience engaged and your message clear.",
      image: "/images/spotlight/JustinOrfus_ArleneDickinson.jpg"
    },
    {
      icon: <FaHandsHelping className="text-4xl text-accent" />,
      title: "Charity Functions",
      description: "Drive donations and engagement at your fundraiser with charismatic hosting that highlights your cause.",
      image: "/images/gallery/JustinOrfus_StilettoRun.jpg"
    },
    {
      icon: <FaGamepad className="text-4xl text-accent" />,
      title: "Game Shows & Entertainment",
      description: "Create memorable interactive experiences with hosting that brings energy and excitement to any game format.",
      image: "/images/gallery/JustinOrfus-ChinPicnic.jpg"
    },
    {
      icon: <FaUsers className="text-4xl text-accent" />,
      title: "Sports Events",
      description: "Engage crowds at sporting events with Justin's high-energy hosting style, perfect for maintaining excitement during breaks in action.",
      image: "/images/gallery/JustinOrfus-Leafs3.jpg"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/gallery/JustinOrfus-CapitalOne.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display"
            >
              Professional <span className="text-accent">Services</span>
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
              With more than 20 years of hosting experience, Justin has the unique ability to connect with intimate 
              audiences of less than 20 or crowds as large as 20,000 – all with ease, enthusiasm and a dose of awesome!
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={ref} className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Services <span className="text-primary">Offered</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Justin offers a wide range of professional emcee services for various events
            </p>
          </div>
          
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 bg-gray-50 dark:bg-dark-light rounded-lg shadow-lg p-8`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-64 sm:h-80 w-full rounded-lg overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      style={{ objectFit: "cover" }}
                      unoptimized
                    />
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary/10 p-4 rounded-full mr-4">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-semibold font-display">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Call to Action */}
          <div className="text-center mt-16 reveal">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 font-display">Ready to book Justin for your event?</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Contact Justin today to check availability and discuss how he can help make your event memorable!
            </p>
            <Link 
              href="/contact" 
              className="btn-primary text-lg px-10 py-4"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
