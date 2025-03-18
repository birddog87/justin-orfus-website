'use client';

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaEnvelope, FaPhone, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const initialValues = {
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    phone: Yup.string().required('Phone number is required'),
    eventType: Yup.string().required('Event type is required'),
    message: Yup.string().required('Message is required'),
  });

  const handleSubmit = (values, { resetForm, setSubmitting }) => {
    // In a real app, you would send this data to your backend
    console.log('Form values:', values);
    setTimeout(() => {
      setIsSubmitted(true);
      resetForm();
      setSubmitting(false);
    }, 1000);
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
            Get In <span className="text-primary">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Want to take your event to new heights? Let's warm up the mic!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-6 font-display">Send a Message</h3>
            
            {isSubmitted ? (
              <div className="bg-green-100 dark:bg-green-900/50 border border-green-400 text-green-700 dark:text-green-300 px-6 py-8 rounded-md text-center">
                <h4 className="text-xl font-semibold mb-2">Thank You!</h4>
                <p>Your message has been sent successfully. Justin will get back to you shortly.</p>
              </div>
            ) : (
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <Field
                        type="text"
                        id="name"
                        name="name"
                        className="input-field"
                        placeholder="Your full name"
                      />
                      <ErrorMessage name="name" component="div" className="text-red-500 mt-1 text-sm" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <Field
                          type="email"
                          id="email"
                          name="email"
                          className="input-field"
                          placeholder="Your email address"
                        />
                        <ErrorMessage name="email" component="div" className="text-red-500 mt-1 text-sm" />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 mb-2">
                          Phone Number
                        </label>
                        <Field
                          type="tel"
                          id="phone"
                          name="phone"
                          className="input-field"
                          placeholder="Your phone number"
                        />
                        <ErrorMessage name="phone" component="div" className="text-red-500 mt-1 text-sm" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="eventType" className="block text-gray-700 dark:text-gray-300 mb-2">
                          Event Type
                        </label>
                        <Field
                          as="select"
                          id="eventType"
                          name="eventType"
                          className="input-field"
                        >
                          <option value="">Select Event Type</option>
                          <option value="Wedding">Wedding</option>
                          <option value="Corporate">Corporate Event</option>
                          <option value="Charity">Charity Event</option>
                          <option value="Entertainment">Game Show / Entertainment</option>
                          <option value="TeamBuilding">Team Building</option>
                          <option value="Other">Other</option>
                        </Field>
                        <ErrorMessage name="eventType" component="div" className="text-red-500 mt-1 text-sm" />
                      </div>

                      <div>
                        <label htmlFor="eventDate" className="block text-gray-700 dark:text-gray-300 mb-2">
                          Event Date (if known)
                        </label>
                        <Field
                          type="date"
                          id="eventDate"
                          name="eventDate"
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 mb-2">
                        Your Message
                      </label>
                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        rows="5"
                        className="input-field"
                        placeholder="Tell us about your event and how Justin can help..."
                      />
                      <ErrorMessage name="message" component="div" className="text-red-500 mt-1 text-sm" />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </Form>
                )}
              </Formik>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-primary rounded-lg p-8 shadow-lg text-white mb-8">
              <h3 className="text-2xl font-semibold mb-6 font-display">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-white/20 p-3 rounded-full mr-4">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-1">Email</h4>
                    <a 
                      href="mailto:justinorfus@gmail.com" 
                      className="text-white/80 hover:text-white transition-colors duration-300"
                    >
                      justinorfus@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-white/20 p-3 rounded-full mr-4">
                    <FaPhone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium mb-1">Phone</h4>
                    <a 
                      href="tel:4168940153" 
                      className="text-white/80 hover:text-white transition-colors duration-300"
                    >
                      (416) 894-0153
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 font-display">Follow Justin</h3>
              
              <div className="space-y-4">
                <a 
                  href="https://www.linkedin.com/in/justinorfus" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white dark:bg-dark rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <FaLinkedin className="text-2xl text-[#0077b5] mr-4" />
                  <div>
                    <h4 className="font-medium">LinkedIn</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Connect professionally</p>
                  </div>
                </a>
                
                <a 
                  href="https://x.com/theorfman" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white dark:bg-dark rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <FaTwitter className="text-2xl text-[#1da1f2] mr-4" />
                  <div>
                    <h4 className="font-medium">X (Twitter)</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Follow for updates</p>
                  </div>
                </a>
                
                <a 
                  href="https://www.instagram.com/manonthemic/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white dark:bg-dark rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <FaInstagram className="text-2xl text-[#e1306c] mr-4" />
                  <div>
                    <h4 className="font-medium">Instagram</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">See Justin in action</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
