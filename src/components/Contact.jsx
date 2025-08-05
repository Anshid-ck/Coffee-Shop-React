import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Star } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div id='contact' className='min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-20'>
      <div className='max-w-7xl mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className='text-center mb-12'
        >
          <h1 className='text-5xl font-bold text-amber-900 mb-4 font-serif'>Get In Touch</h1>
          <div className='w-16 h-1 bg-amber-900 mx-auto mb-4'></div>
          <p className='text-lg text-gray-700 max-w-2xl mx-auto'>
            Questions, feedback, or just want to chat? We’re here to help!
          </p>
        </motion.div>

        <div className='grid lg:grid-cols-2 gap-12'>
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className='bg-white rounded-xl shadow-md p-6'
          >
            <h2 className='text-xl font-bold text-gray-800 mb-4 font-serif'>Send us a Message</h2>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className='bg-green-100 border border-green-400 text-green-700 px-3 py-2 rounded mb-4 text-sm flex items-center'
              >
                <Star className='w-4 h-4 mr-2' />
                Thank you! Your message has been sent successfully.
              </motion.div>
            )}

            <div className='space-y-3'>
              <div className='grid md:grid-cols-2 gap-3'>
                <div>
                  <label className='block text-xs font-semibold text-gray-700 mb-1'>Full Name *</label>
                  <input
                    type='text'
                    name='name'
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className='w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-amber-900 focus:outline-none'
                    placeholder='Your Name'
                  />
                </div>
                <div>
                  <label className='block text-xs font-semibold text-gray-700 mb-1'>Email *</label>
                  <input
                    type='email'
                    name='email'
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className='w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-amber-900 focus:outline-none'
                    placeholder='your@email.com'
                  />
                </div>
              </div>
              <div>
                <label className='block text-xs font-semibold text-gray-700 mb-1'>Subject</label>
                <input
                  type='text'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  className='w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-amber-900 focus:outline-none'
                  placeholder='Subject...'
                />
              </div>
              <div>
                <label className='block text-xs font-semibold text-gray-700 mb-1'>Message *</label>
                <textarea
                  name='message'
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows='4'
                  className='w-full px-3 py-2 text-sm border border-gray-300 rounded focus:border-amber-900 focus:outline-none resize-none'
                  placeholder='Your message...'
                />
              </div>
              <motion.button
                type='submit'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className='w-full bg-gradient-to-r from-amber-900 to-orange-800 text-white text-sm font-semibold py-3 rounded shadow-md hover:shadow-lg transition duration-300 flex items-center justify-center space-x-2'
              >
                <Send className='w-4 h-4' />
                <span>Send Message</span>
              </motion.button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className='space-y-4'
          >
            <div className='bg-white rounded-xl shadow-md p-6'>
              <h2 className='text-xl font-bold text-gray-800 mb-4 font-serif'>Contact Information</h2>

              <div className='space-y-4'>
                <div className='flex items-start gap-3'>
                  <div className='bg-amber-100 p-2 rounded-full'>
                    <MapPin className='w-5 h-5 text-amber-900' />
                  </div>
                  <div>
                    <h3 className='text-sm font-bold text-gray-800 mb-1'>Visit Us</h3>
                    <p className='text-gray-600 text-sm'>123 Coffee Street</p>
                    <p className='text-gray-600 text-sm'>Downtown District</p>
                    <p className='text-gray-600 text-sm'>City, State 12345</p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <div className='bg-amber-100 p-2 rounded-full'>
                    <Phone className='w-5 h-5 text-amber-900' />
                  </div>
                  <div>
                    <h3 className='text-sm font-bold text-gray-800 mb-1'>Call Us</h3>
                    <p className='text-gray-600 text-sm'>+1 (555) 123-4567</p>
                    <p className='text-gray-600 text-sm'>+1 (555) 987-6543</p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <div className='bg-amber-100 p-2 rounded-full'>
                    <Mail className='w-5 h-5 text-amber-900' />
                  </div>
                  <div>
                    <h3 className='text-sm font-bold text-gray-800 mb-1'>Email Us</h3>
                    <p className='text-gray-600 text-sm'>info@brewhaven.com</p>
                    <p className='text-gray-600 text-sm'>support@brewhaven.com</p>
                  </div>
                </div>
                <div className='flex items-start gap-3'>
                  <div className='bg-amber-100 p-2 rounded-full'>
                    <Clock className='w-5 h-5 text-amber-900' />
                  </div>
                  <div>
                    <h3 className='text-sm font-bold text-gray-800 mb-1'>Hours</h3>
                    <p className='text-gray-600 text-sm'>Mon-Fri: 7AM - 9PM</p>
                    <p className='text-gray-600 text-sm'>Sat-Sun: 8AM - 10PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
