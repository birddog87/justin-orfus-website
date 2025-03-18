'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaCalendarCheck, FaGlassCheers, FaHeart } from 'react-icons/fa';

export default function WeddingSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
            Wedding <span className="text-primary">MC Services</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Make your special day unforgettable with a professional emcee
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6 font-display">
              "Thanks to his ability to connect with any audience, Justin makes a terrific wedding emcee. 
              He makes guests feel welcome so the bride and groom can relax knowing they have a true professional 
              hosting their wedding!"
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <FaCalendarCheck className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="text-xl font-medium mb-2">Pre-Wedding</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    It wouldn't feel right to have a stranger sharing the stage on your big day. A meet-and-greet 
                    prior to the wedding ensures that Justin will have a much better idea of the vision and direction 
                    for the night. Justin will consult with the run of show, develop interactive and entertaining games, 
                    and script bridal party and guest introductions, but, most importantly, he will build comfort by 
                    getting to know you!
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <FaGlassCheers className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="text-xl font-medium mb-2">Wedding Day</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    It's time to allow Justin to take the podium and do his thing. From the moment he instructs 
                    the guests to 'take their seats', he will immediately bring his energy and passion to your 
                    reception and keep the evening moving in a fun direction. Justin will collaborate with you 
                    and your DJ to tailor his presence to suit the vibe of the evening. He works hard to prepare, 
                    and always brings his A-game to ensure the bride, groom, guests, and Grandma are all having fun!
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <FaHeart className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="text-xl font-medium mb-2">After the Formalities</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Justin typically hangs up the mic once the dance floor opens. At that point, the bride and 
                    groom can relax, enjoy, and depart on their honeymoon knowing they just threw an EPIC party!
                  </p>
                </div>
              </div>
            </div>
            
            <Link 
              href="/weddings"
              className="btn-primary"
            >
              Learn More About Wedding Services
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/weddings/justin-wedding.jpg"
                alt="Justin Orfus as Wedding MC"
                fill
                style={{objectFit: "cover"}}
                className="hover-scale"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-dark-light p-6 rounded-lg shadow-lg max-w-xs">
              <p className="italic text-gray-600 dark:text-gray-300 mb-4">
                "Justin was fantastic at delivering humorous stories and jokes that tied in with some special moments 
                in our life that had our guests laughing out loud."
              </p>
              <p className="font-semibold">Alexia & Luis</p>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
            Featured in "Elegant Wedding" magazine and on CTV's "Where To I Do?", Justin's 
            wedding MC services have helped countless couples create unforgettable celebrations.
          </p>
          <Link 
            href="/contact"
            className="btn-primary"
          >
            Book Your Wedding MC Today
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
