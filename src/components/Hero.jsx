import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Award, Globe, Truck } from 'lucide-react';

const Hero = () => {
  const floatingGrains = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-rice-gold/30 via-cream/50 to-deep-green/30" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1920')] bg-cover bg-center opacity-20" />
      </div>

      {/* Floating Grain Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {floatingGrains.map((grain) => (
          <motion.div
            key={grain.id}
            className="absolute text-rice-gold/30"
            style={{
              left: `${grain.x}%`,
              top: `${grain.y}%`,
              fontSize: grain.size,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 5 + grain.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            🌾
          </motion.div>
        ))}
      </div>

      <div className="container-custom relative z-20 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full mb-6"
            >
              <Award className="w-5 h-5 text-rice-gold" />
              <span className="text-sm font-medium text-organic-brown">
                50+ Years of Excellence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              50 Years of Trust in{' '}
              <span className="text-gradient">Every Grain</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-organic-brown/80 mb-8 leading-relaxed"
            >
              At Pan India Foods, tradition meets innovation to deliver the finest 
              quality rice and food grains across generations. Every grain is a 
              promise of purity and perfection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-rice-gold text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-deep-green transition-colors shadow-lg"
              >
                Explore Products
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/80 backdrop-blur text-elegant-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-colors border border-rice-gold/30"
              >
                Our Legacy
              </motion.button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-8"
            >
              {[
                { icon: Globe, label: 'Global Export' },
                { icon: Truck, label: 'Fast Delivery' },
                { icon: Award, label: 'Premium Quality' },
              ].map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex items-center gap-2 bg-white/60 backdrop-blur px-4 py-3 rounded-xl"
                >
                  <badge.icon className="w-6 h-6 text-rice-gold" />
                  <span className="font-medium text-sm">{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '50+', label: 'Years Experience' },
                { number: '10K+', label: 'Tons Delivered' },
                { number: '5000+', label: 'Happy Clients' },
                { number: '25+', label: 'Countries Served' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-6 rounded-2xl text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="font-serif text-4xl font-bold text-gradient mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-organic-brown font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-organic-brown"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <ArrowDown className="w-6 h-6 text-rice-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
