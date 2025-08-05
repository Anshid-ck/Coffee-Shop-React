import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, Coffee, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    { name: "Coffee Catering", href: "#" },
    { name: "Private Events", href: "#" },
    { name: "Coffee Subscriptions", href: "#" },
    { name: "Barista Training", href: "#" },
    { name: "Corporate Packages", href: "#" }
  ];

  const socialLinks = [
    { icon: <Instagram className="w-6 h-6" />, href: "#", color: "hover:text-pink-400" },
    { icon: <Facebook className="w-6 h-6" />, href: "#", color: "hover:text-blue-400" },
    { icon: <Twitter className="w-6 h-6" />, href: "#", color: "hover:text-sky-400" },
    { icon: <Linkedin className="w-6 h-6" />, href: "#", color: "hover:text-blue-600" }
  ];

  return (
    <footer className='relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden'>
      {/* Background Pattern */}
      <div className='absolute inset-0 opacity-5'>
        <div className='absolute inset-0 bg-repeat opacity-20' 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '60px 60px'
             }}>
        </div>
      </div>

      <div className='relative max-w-7xl mx-auto px-4 py-16'>
        {/* Main Footer Content */}
        <div className='grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12'>
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='lg:col-span-1'
          >
            <div className='flex items-center space-x-3 mb-6'>
              <div className='bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-full'>
                <Coffee className="w-8 h-8 text-white" />
              </div>
              <h2 className='text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent'>
                Brew Haven
              </h2>
            </div>
            <p className='text-gray-400 leading-relaxed mb-6 max-w-xs'>
              Crafting exceptional coffee experiences since 2010. Where passion meets perfection in every cup.
            </p>
            <div className='flex space-x-4'>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`bg-gray-800 p-3 rounded-full transition-all duration-300 ${social.color} hover:bg-gray-700`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className='text-xl font-bold mb-6 text-amber-400'>Quick Links</h3>
            <ul className='space-y-3'>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className='text-gray-400 hover:text-amber-400 transition-colors duration-300 flex items-center group'
                  >
                    <span className='w-2 h-2 bg-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className='text-xl font-bold mb-6 text-amber-400'>Our Services</h3>
            <ul className='space-y-3'>
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className='text-gray-400 hover:text-amber-400 transition-colors duration-300 flex items-center group'
                  >
                    <span className='w-2 h-2 bg-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className='text-xl font-bold mb-6 text-amber-400'>Get in Touch</h3>
            <div className='space-y-4'>
              <div className='flex items-start space-x-3'>
                <MapPin className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className='text-gray-400 text-sm leading-relaxed'>
                    123 Coffee Street<br />
                    Downtown District<br />
                    City, State 12345
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-3'>
                <Phone className="w-5 h-5 text-amber-400" />
                <p className='text-gray-400'>+1 (555) 123-4567</p>
              </div>
              <div className='flex items-center space-x-3'>
                <Mail className="w-5 h-5 text-amber-400" />
                <p className='text-gray-400'>info@brewhaven.com</p>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className='mt-8'>
              <h4 className='text-lg font-semibold mb-4 text-amber-400'>Stay Updated</h4>
              <div className='flex flex-col sm:flex-row gap-2'>
                <input
                  type="email"
                  placeholder="Your email"
                  className='flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-400 focus:outline-none text-white placeholder-gray-500'
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300'
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className='border-t border-gray-700 mb-8'></div>

        {/* Bottom Section */}
        <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='flex items-center space-x-2 text-gray-400'
          >
            <span>&copy; {new Date().getFullYear()} Brew Haven. Made with</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>for coffee lovers</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='flex items-center space-x-6 text-sm text-gray-400'
          >
            <a href="#" className='hover:text-amber-400 transition-colors duration-300'>Privacy Policy</a>
            <a href="#" className='hover:text-amber-400 transition-colors duration-300'>Terms of Service</a>
            <a href="#" className='hover:text-amber-400 transition-colors duration-300'>Cookie Policy</a>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className='fixed bottom-8 right-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50'
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>
    </footer>
  );
};

export default Footer;