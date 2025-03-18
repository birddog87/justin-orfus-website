'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-dark text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={variants}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
            Meet <span className="text-primary">Justin Orfus</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Professional Emcee with over two decades of experience bringing energy and enthusiasm to events of all sizes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-xl"
          >
            <Image
              src="/images/gallery/IMG_7882.jpg"
              alt="Justin Orfus - Professional Emcee"
              fill
              style={{objectFit: "cover", objectPosition: "center"}}
              className="hover-scale"
              priority
              unoptimized
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/80 to-transparent p-6">
              <p className="text-white text-xl font-medium">Justin Orfus</p>
              <p className="text-accent italic">Man on the Mic</p>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-3 font-display">Professional Background</h3>
              <p className="text-gray-300">
                Justin is a graduate of Carleton University and the Humber College Radio Broadcasting program, 
                as well as The Second City theatre for improv and stand-up comedy. This unique blend of education 
                has equipped him with the perfect skill set for engaging audiences of all sizes.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3 font-display">Extensive Experience</h3>
              <p className="text-gray-300">
                You may recognize Justin as the in-game host entertaining fans at Toronto Maple Leaf games, 
                but that's just one facet of his career. His hosting credentials span weddings, product launches, 
                celebrity interviews, contest chaperoning, game shows, and much more.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3 font-display">Brand Collaborations</h3>
              <p className="text-gray-300">
                As an emcee for corporate events, panel discussions and charity functions, Justin has 
                embraced the opportunity to work with and represent some of Canada's most notable brands 
                such as PlayStation, Rogers, Harvey's, Samsung and the NFL.
              </p>
            </div>

            <Link 
              href="/about" 
              className="inline-block btn-primary mt-4"
            >
              Learn More About Justin
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
