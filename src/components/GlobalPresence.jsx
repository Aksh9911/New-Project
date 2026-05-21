import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, Ship, Plane, Warehouse, TrendingUp } from 'lucide-react';

const GlobalPresence = () => {
  const countries = [
    { name: 'UAE', flag: '🇦🇪', exports: '2,500 Tons' },
    { name: 'Saudi Arabia', flag: '🇸🇦', exports: '3,200 Tons' },
    { name: 'Qatar', flag: '🇶🇦', exports: '1,800 Tons' },
    { name: 'Kuwait', flag: '🇰🇼', exports: '1,500 Tons' },
    { name: 'Oman', flag: '🇴🇲', exports: '1,200 Tons' },
    { name: 'USA', flag: '🇺🇸', exports: '2,000 Tons' },
    { name: 'UK', flag: '🇬🇧', exports: '1,800 Tons' },
    { name: 'Canada', flag: '🇨🇦', exports: '1,500 Tons' },
    { name: 'Australia', flag: '🇦🇺', exports: '1,200 Tons' },
    { name: 'Singapore', flag: '🇸🇬', exports: '1,000 Tons' },
    { name: 'Malaysia', flag: '🇲🇾', exports: '1,500 Tons' },
    { name: 'Nepal', flag: '🇳🇵', exports: '2,000 Tons' },
  ];

  const stats = [
    { icon: Globe, value: '25+', label: 'Countries Served' },
    { icon: Ship, value: '50K+', label: 'Annual Export (Tons)' },
    { icon: Warehouse, value: '15+', label: 'Distribution Centers' },
    { icon: TrendingUp, value: '40%', label: 'Yearly Growth' },
  ];

  return (
    <section id="global" className="section-padding bg-cream">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rice-gold font-semibold text-sm uppercase tracking-wider">
            Global Presence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            Bringing Indian <span className="text-gradient">Excellence</span> Worldwide
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            Our premium rice and food grains reach tables across the globe, 
            delivering the taste of India to international markets.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-6 rounded-2xl text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-rice-gold to-deep-green rounded-full flex items-center justify-center"
              >
                <stat.icon className="w-7 h-7 text-white" />
              </motion.div>
              <div className="font-serif text-3xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-organic-brown font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Interactive Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Map Visualization */}
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl overflow-hidden relative">
                  {/* Simplified World Map Representation */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Globe className="w-48 h-48 text-rice-gold/20" />
                  </div>
                  {/* Map Pins */}
                  {countries.slice(0, 6).map((country, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="absolute"
                      style={{
                        top: `${20 + index * 12}%`,
                        left: `${30 + (index % 3) * 20}%`,
                      }}
                    >
                      <div className="relative">
                        <div className="w-4 h-4 bg-rice-gold rounded-full animate-ping absolute" />
                        <div className="w-4 h-4 bg-rice-gold rounded-full relative flex items-center justify-center text-xs">
                          {country.flag}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Country List */}
              <div>
                <h3 className="font-serif text-2xl font-bold mb-6">
                  Export Destinations
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {countries.map((country, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 bg-soft-beige/50 rounded-xl"
                    >
                      <span className="text-2xl">{country.flag}</span>
                      <div>
                        <div className="font-semibold">{country.name}</div>
                        <div className="text-sm text-organic-brown/70">{country.exports}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Logistics Network */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-serif text-3xl font-bold text-center mb-12">
            Our Logistics Network
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Ship, title: 'Sea Freight', desc: 'Major shipping routes to all continents' },
              { icon: Plane, title: 'Air Freight', desc: 'Express delivery for urgent orders' },
              { icon: Plane, title: 'Land Transport', desc: 'Extensive road network across regions' },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-rice-gold to-deep-green rounded-2xl flex items-center justify-center"
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="font-semibold text-xl mb-2">{item.title}</h4>
                <p className="text-organic-brown/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GlobalPresence;
