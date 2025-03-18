'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaQuoteLeft } from 'react-icons/fa';

// Import Swiper styles (we'll include this in our main layout)
import 'swiper/css';
import 'swiper/css/pagination';

export default function TestimonialCarousel() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const testimonials = [
    {
      quote: "Justin has the ability to make a wedding or event reception entertaining and something that people will remember for years to come. During our experience, he was exceedingly versatile and took the extra effort to ensure we were happy and that he did his job well. The audience was captivated by his energy and charisma whenever he held the microphone.",
      name: "Rebecca & Scott",
      type: "Wedding"
    },
    {
      quote: "It's not his stature that makes him stand out, but rather his charm and ability to engage the crowd and simply keep them entertained. Justin was fantastic at delivering humorous stories and jokes that tied in with some special moments in our life that had our guest laughing out loud. If you're looking for an MC that will make your event memorable, Justin Orfus fits the bill!",
      name: "Alexia & Luis",
      type: "Wedding"
    },
    {
      quote: "He is absolutely the best in the industry!",
      name: "Shenette & Jimmy",
      type: "Wedding"
    },
    {
      quote: "There is only one person I trust to handle MCing for my clients, and that's Justin. Anyone looking for an engaging personality and hilarious spontaneity will be thrilled with his hosting. I continue to refer everyone to him with certainty that they will be taken care of by a consummate professional.",
      name: "Danny Floh Back",
      type: "DJ Floh Back Productions"
    }
  ];

  return (
    <section 
      ref={ref} 
      className="py-20 bg-primary bg-opacity-5 dark:bg-dark-light overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Hear what satisfied clients have to say about their experience with Justin
          </p>
        </motion.div>

        {mounted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop={true}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
              className="testimonial-swiper"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white dark:bg-dark rounded-lg shadow-lg p-8 h-full flex flex-col">
                    <FaQuoteLeft className="text-4xl text-primary opacity-20 mb-6" />
                    <p className="text-gray-600 dark:text-gray-300 flex-grow mb-6 italic">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-semibold text-lg">{testimonial.name}</p>
                      <p className="text-primary text-sm">{testimonial.type}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-accent font-medium text-lg italic mb-2">Featured In</p>
          <p className="text-gray-600 dark:text-gray-300">
            Justin's work has been featured in "Elegant Wedding" magazine and on CTV's "Where To I Do?"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
