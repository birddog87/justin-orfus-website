'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FaMicrophone, FaHeart, FaBuilding, FaHandsHelping, FaGamepad, FaUsers } from 'react-icons/fa';
import Link from 'next/link';

export default function ServicesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: <FaHeart className="text-4xl text-accent" />,
      title: "Weddings",
      description: "Make your special day unforgettable with a professional emcee who ensures a smooth, entertaining reception."
    },
    {
      icon: <FaBuilding className="text-4xl text-accent" />,
      title: "Corporate Events",
      description: "Elevate your corporate gatherings with professional hosting that keeps your audience engaged and your message clear."
    },
    {
      icon: <FaHandsHelping className="text-4xl text-accent" />,
      title: "Charity Functions",
      description: "Drive donations and engagement at your fundraiser with charismatic hosting that highlights your cause."
    },
    {
      icon: <FaGamepad className="text-4xl text-accent" />,
      title: "Game Shows & Entertainment",
      description: "Create memorable interactive experiences with hosting that brings energy and excitement to any game format."
    },
    {
      icon: <FaUsers className="text-4xl text-accent" />,
      title: "Team Building",
      description: "Foster connection and collaboration with team-building activities facilitated by an engaging host."
    },
    {
      icon: <FaMicrophone className="text-4xl text-accent" />,
      title: "Voice Overs & Interviews",
      description: "Professional voice work and celebrity interviews delivered with clarity and charisma."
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section ref={ref} className="py-20 bg-white dark:bg-dark overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
            Professional <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Justin brings his signature energy and professionalism to a wide range of events
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-center mb-4 font-display">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-6">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
            With more than 20 years of hosting experience, Justin has the unique ability to connect with intimate 
            audiences of less than 20 or crowds as large as 20,000 – all with ease, enthusiasm and a dose of awesome!
          </p>
          <Link 
            href="/services"
            className="btn-primary"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
