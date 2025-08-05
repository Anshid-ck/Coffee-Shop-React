import React from 'react'
import { motion } from 'framer-motion';
import { Coffee, Leaf, Heart, Users } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Coffee className="text-amber-900 w-12 h-12 mb-3" />,
      title: "Premium Quality",
      description: "We source only the finest coffee beans from sustainable farms worldwide."
    },
    {
      icon: <Leaf className="text-green-600 w-12 h-12 mb-3" />,
      title: "Sustainable Sourcing", 
      description: "Committed to ethical trading and environmental responsibility."
    },
    {
      icon: <Heart className="text-red-500 w-12 h-12 mb-3" />,
      title: "Crafted with Love",
      description: "Every cup is prepared with passion and attention to detail."
    },
    {
      icon: <Users className="text-blue-600 w-12 h-12 mb-3" />,
      title: "Community Focus",
      description: "Building connections one cup at a time in our local community."
    }
  ];
  return (
    <div>
      <div id='about' className='py-20 bg-gradient-to-br from-amber-50 to-orange-100 min-h-screen'>
        <div className='max-w-7xl mx-auto px-4'>
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className='text-center mb-16'
          >
            <h1 className='text-amber-900 text-6xl font-bold mb-6 font-serif'>Our Story</h1>
            <div className='w-24 h-1 bg-amber-900 mx-auto mb-6'></div>
            <p className='text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed'>
              Founded in 2010 with a simple dream: to bring exceptional coffee experiences to our community.
              What started as a small coffee cart has grown into a beloved local institution.
            </p>
          </motion.div>

          {/* Main Content */}
          <div className='grid lg:grid-cols-2 gap-12 items-center mb-16'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Coffee Shop Interior"
                className='w-full rounded-3xl shadow-2xl max-h-96 object-cover'
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className='space-y-6'
            >
              <h2 className='text-5xl font-bold text-amber-900 font-serif'>
                Passion Meets Perfection
              </h2>
              <p className='text-gray-700 text-lg leading-relaxed'>
                Our founder, Jane Doe, started this journey with a vision to create more than just a coffee shop.
                She wanted to build a place where quality meets community, where every cup tells a story.
              </p>
              <p className='text-gray-700 text-lg leading-relaxed'>
                Today, we continue that legacy by carefully selecting beans from ethical farms,
                roasting them to perfection, and serving them with the warmth and hospitality that
                makes every visit special.
              </p>
              <div className='bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-2xl border-l-4 border-amber-900 shadow-lg'>
                <p className='text-amber-900 font-semibold italic text-xl mb-2'>
                  "Great coffee is not just a drink, it's an experience that connects people and creates memories."
                </p>
                <p className='text-amber-700 text-sm'>- Jane Doe, Founder</p>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className='mb-16'
          >
            <h3 className='text-5xl font-bold text-amber-900 text-center mb-12 font-serif'>What Makes Us Special</h3>
            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className='bg-white rounded-3xl p-8 shadow-xl text-center hover:shadow-2xl transition-all duration-300'
                >
                  <div className='flex justify-center mb-4'>{feature.icon}</div>
                  <h4 className='text-xl font-bold text-gray-800 mb-4'>
                    {feature.title}
                  </h4>
                  <p className='text-gray-600 leading-relaxed'>
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className='bg-gradient-to-r from-amber-900 to-orange-800 rounded-3xl p-12 text-white text-center shadow-2xl'
          >
            <div className='grid md:grid-cols-4 gap-8'>
              <div className='space-y-2'>
                <h3 className='text-5xl font-bold mb-2'>15+</h3>
                <p className='text-xl opacity-90'>Years of Excellence</p>
              </div>
              <div className='space-y-2'>
                <h3 className='text-5xl font-bold mb-2'>50K+</h3>
                <p className='text-xl opacity-90'>Happy Customers</p>
              </div>
              <div className='space-y-2'>
                <h3 className='text-5xl font-bold mb-2'>25+</h3>
                <p className='text-xl opacity-90'>Coffee Varieties</p>
              </div>
              <div className='space-y-2'>
                <h3 className='text-5xl font-bold mb-2'>100%</h3>
                <p className='text-xl opacity-90'>Satisfaction Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About