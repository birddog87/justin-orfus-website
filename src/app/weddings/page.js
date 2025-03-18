'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCalendarCheck, FaGlassCheers, FaHeart, FaCheck, FaQuoteLeft } from 'react-icons/fa';

export default function WeddingsPage() {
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

  // Wedding testimonials
  const testimonials = [
    {
      quote: "Justin has the ability to make a wedding or event reception entertaining and something that people will remember for years to come. During our experience, he was exceedingly versatile and took the extra effort to ensure we were happy and that he did his job well. The audience was captivated by his energy and charisma whenever he held the microphone.",
      name: "Rebecca & Scott"
    },
    {
      quote: "It's not his stature that makes him stand out, but rather his charm and ability to engage the crowd and simply keep them entertained. Justin was fantastic at delivering humorous stories and jokes that tied in with some special moments in our life that had our guest laughing out loud. If you're looking for an MC that will make your event memorable, Justin Orfus fits the bill!",
      name: "Alexia & Luis"
    },
    {
      quote: "He is absolutely the best in the industry!",
      name: "Shenette & Jimmy"
    },
    {
      quote: "There is only one person I trust to handle MCing for my clients, and that's Justin. Anyone looking for an engaging personality and hilarious spontaneity will be thrilled with his hosting. I continue to refer everyone to him with certainty that they will be taken care of by a consummate professional.",
      name: "Danny Floh Back",
      role: "DJ Floh Back Productions"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/weddings/wedding.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display"
            >
              Wedding <span className="text-accent">MC Services</span>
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
              "Thanks to his ability to connect with any audience, Justin makes a terrific wedding emcee. 
              He makes guests feel welcome so the bride and groom can relax knowing they have a true professional 
              hosting their wedding!"
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link href="/contact" className="btn-primary text-lg">
                Book Your Wedding MC
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wedding Process */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              The Wedding MC <span className="text-primary">Process</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From preparation to celebration, Justin ensures your special day is perfect
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="reveal reveal-delay-1">
              <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FaCalendarCheck className="text-3xl text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 font-display">Pre-Wedding</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  It wouldn't feel right to have a stranger sharing the stage on your big day. A meet-and-greet 
                  prior to the wedding ensures that Justin will have a much better idea of the vision and direction 
                  for the night.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Consultation on run of show</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Development of interactive games</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Scripting bridal party introductions</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Building comfort through personal connection</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="reveal reveal-delay-2">
              <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FaGlassCheers className="text-3xl text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 font-display">Wedding Day</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  It's time to allow Justin to take the podium and do his thing. From the moment he instructs 
                  the guests to 'take their seats', he will immediately bring his energy and passion to your 
                  reception.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Managing the reception timeline</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Entertaining introduction of wedding party</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Coordination with DJ and vendors</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Keeping guests engaged and informed</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Facilitating special moments and traditions</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="reveal reveal-delay-3">
              <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FaHeart className="text-3xl text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 font-display">After Formalities</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Justin typically hangs up the mic once the dance floor opens. At that point, the bride and 
                  groom can relax, enjoy, and depart on their honeymoon knowing they just threw an EPIC party!
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Seamless transition to dancing and celebration</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Ensuring all formal elements are completed</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Coordinating with DJ for party atmosphere</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-primary mt-1 mr-2" />
                    <span>Peace of mind for the newlyweds</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Gallery */}
      <section ref={ref} className="py-20 bg-gray-50 dark:bg-dark-light overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Wedding <span className="text-primary">Gallery</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Browse through some of Justin's memorable wedding moments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              '/images/weddings/wedding.jpg',
              '/images/weddings/V%2BJ_419.jpg',
              '/images/weddings/V+J_575.jpg',
              '/images/weddings/Image-1.jpg',
              '/images/weddings/IMG_3577.jpg',
              '/images/weddings/IMG_5248.jpg',
              '/images/weddings/Justin%2B1.jpg',
              '/images/weddings/Justin+2.jpg',
              '/images/weddings/image-asset.jpeg'
            ].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg group"
              >
                <Image 
                  src={img} 
                  alt="Justin as Wedding MC" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-all duration-500 group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Client <span className="text-primary">Testimonials</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Hear what couples have to say about Justin as their wedding MC
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal reveal-delay-1">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg">
                <FaQuoteLeft className="text-4xl text-primary opacity-20 mb-6" />
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-lg">{testimonial.name}</p>
                  {testimonial.role && (
                    <p className="text-primary text-sm">{testimonial.role}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner */}
      <section className="py-16 bg-gray-50 dark:bg-dark-light">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between bg-white dark:bg-dark rounded-lg p-8 shadow-lg reveal">
            <div className="md:w-1/4 mb-6 md:mb-0">
              <Image 
                src="/images/weddings/Floh.jpg" 
                alt="DJ Floh Back" 
                width={200} 
                height={200}
                className="rounded-full mx-auto"
                unoptimized
              />
            </div>
            <div className="md:w-3/4 md:pl-8">
              <h3 className="text-2xl font-semibold mb-4 font-display">Preferred Partner</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Justin works closely with DJ Floh Back Productions to create seamless wedding experiences. 
                Together, they ensure perfect coordination between MC duties and music, creating a cohesive 
                and memorable event.
              </p>
              <a 
                href="https://www.flohback.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-dark transition-colors duration-300"
              >
                Visit www.flohback.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Game Show Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Wedding <span className="text-primary">Games</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Justin can incorporate fun, interactive games to keep your guests entertained
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center reveal reveal-delay-1">
            <div className="md:w-1/2">
              <Image 
                src="/images/weddings/Game252521.jpg" 
                alt="Justin hosting wedding games" 
                width={600} 
                height={400}
                className="rounded-lg shadow-lg"
                unoptimized
              />
            </div>
            <div className="md:w-1/2 space-y-4">
              <h3 className="text-2xl font-semibold font-display">Interactive Entertainment</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Justin can custom-design entertaining games for your reception that get guests laughing, 
                participating, and creating memories. From the classic shoe game to custom trivia about the 
                couple, these activities help break the ice and build a fun atmosphere.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                All games are tailored to fit your wedding style and guest demographic, ensuring everyone 
                feels comfortable and engaged.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">
              Ready to Make Your Wedding Day Unforgettable?
            </h2>
            <p className="text-xl mb-10 opacity-90">
              Contact Justin today to discuss how he can help make your wedding reception a memorable, 
              stress-free celebration for you and your guests.
            </p>
            <Link 
              href="/contact" 
              className="btn bg-white text-primary hover:bg-gray-100 focus:ring-white text-lg px-10 py-4"
            >
              Book Your Wedding MC
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
