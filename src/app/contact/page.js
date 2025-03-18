'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaEnvelope, FaPhone, FaLinkedin, FaTwitter, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    <>
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/contact/contact-hero.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display"
            >
              Get In <span className="text-accent">Touch</span>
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
              Want to take your event to new heights? Let's warm up the mic!
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg"
            >
              <h2 className="text-3xl font-semibold mb-6 font-display">Send a Message</h2>
              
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
                        className="w-full btn-primary text-lg py-4"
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
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-primary rounded-lg p-8 shadow-lg text-white">
                <h2 className="text-3xl font-semibold mb-6 font-display">Contact Information</h2>
                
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
                  
                  <div className="flex items-start">
                    <div className="bg-white/20 p-3 rounded-full mr-4">
                      <FaMapMarkerAlt className="text-xl" />
                    </div>
                    <div>
                      <h4 className="text-lg font-medium mb-1">Location</h4>
                      <p className="text-white/80">
                        Greater Toronto Area, Ontario, Canada
                      </p>
                      <p className="text-white/80 text-sm mt-1">
                        Available for events nationwide
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 font-display">Follow Justin</h2>
                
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
                      <p className="text-gray-500 dark:text-gray-400 text-sm">linkedin.com/in/justinorfus</p>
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
                      <p className="text-gray-500 dark:text-gray-400 text-sm">x.com/theorfman</p>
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
                      <p className="text-gray-500 dark:text-gray-400 text-sm">instagram.com/manonthemic</p>
                    </div>
                  </a>
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-dark-light rounded-lg p-8 shadow-lg text-center">
                <h3 className="text-xl font-semibold mb-4 font-display">Ready to Book?</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Contact Justin today to check availability for your upcoming event!
                </p>
                <a 
                  href="tel:4168940153"
                  className="btn-primary inline-block"
                >
                  Call Now: (416) 894-0153
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have questions about booking Justin for your event? Find answers to common inquiries below.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto grid gap-6">
            <div className="bg-white dark:bg-dark rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 font-display">How far in advance should I book?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                For weddings and major events, it's recommended to book 6-12 months in advance to ensure availability. 
                For smaller corporate events, 2-3 months notice is typically sufficient, but earlier is always better.
              </p>
            </div>
            
            <div className="bg-white dark:bg-dark rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 font-display">What areas do you service?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Justin is based in the Greater Toronto Area but is available for events throughout Canada. 
                Travel expenses may apply for events outside the GTA.
              </p>
            </div>
            
            <div className="bg-white dark:bg-dark rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 font-display">How do we prepare for our wedding MC service?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                After booking, Justin will schedule a consultation to discuss your vision, timeline, and special 
                requests. He'll work with you to create a personalized run of show and prepare introductions 
                for your wedding party.
              </p>
            </div>
            
            <div className="bg-white dark:bg-dark rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 font-display">Do you work with specific DJs or can you work with our chosen vendors?</h3>
<p className="text-gray-600 dark:text-gray-300">
While Justin has a great working relationship with DJ Floh Back Productions, he can seamlessly work with any DJ or vendor of your choice. He'll coordinate with your team to ensure everything runs smoothly.
</p>
</div>
<div className="bg-white dark:bg-dark rounded-lg p-6 shadow-md">
          <h3 className="text-xl font-semibold mb-3 font-display">What is your pricing structure?</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Pricing varies based on the type of event, date, location, and specific requirements. Contact Justin directly for a personalized quote tailored to your event needs.
          </p>
        </div>
      </div>
    </div>
  </section>
</>
);
}
