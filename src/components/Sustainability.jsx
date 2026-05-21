import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Sun, Recycle, Heart, Sprout } from 'lucide-react';

const Sustainability = () => {
  const initiatives = [
    {
      icon: Leaf,
      title: 'Sustainable Farming',
      description: 'Partnering with farmers who practice sustainable agriculture, preserving soil health and biodiversity for future generations.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Recycle,
      title: 'Eco-Friendly Packaging',
      description: 'Using biodegradable and recyclable packaging materials to minimize our environmental footprint and promote circular economy.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Heart,
      title: 'Farmer Partnerships',
      description: 'Building long-term relationships with farmers, ensuring fair prices and supporting rural communities.',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: Droplets,
      title: 'Water Conservation',
      description: 'Implementing water-efficient processing methods and supporting water conservation initiatives in farming communities.',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Sun,
      title: 'Renewable Energy',
      description: 'Utilizing solar energy in our processing facilities to reduce carbon emissions and promote clean energy adoption.',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Sprout,
      title: 'Organic Sourcing',
      description: 'Expanding our organic product range and supporting organic farming practices that avoid harmful chemicals and pesticides.',
      color: 'from-lime-500 to-green-600'
    },
  ];

  return (
    <section id="sustainability" className="section-padding bg-gradient-to-br from-deep-green/5 to-cream">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-deep-green font-semibold text-sm uppercase tracking-wider">
            Sustainability
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            Committed to a <span className="text-gradient">Greener Future</span>
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            At Pan India Foods, we believe that business growth and environmental 
            responsibility go hand in hand. Our sustainability initiatives reflect our 
            commitment to the planet and future generations.
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg h-full relative overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${initiative.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${initiative.color} flex items-center justify-center mb-6 relative z-10`}
                >
                  <initiative.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="font-serif text-xl font-bold mb-3">{initiative.title}</h3>
                  <p className="text-organic-brown/70 leading-relaxed">
                    {initiative.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-deep-green to-emerald-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="font-serif text-3xl font-bold text-center mb-12">
              Our Environmental Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '500+', label: 'Farmers Supported', icon: Heart },
                { value: '40%', label: 'Water Saved', icon: Droplets },
                { value: '60%', label: 'Renewable Energy', icon: Sun },
                { value: '100%', label: 'Biodegradable Packaging', icon: Recycle },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <stat.icon className="w-8 h-8" />
                  </motion.div>
                  <div className="font-serif text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sustainability;
