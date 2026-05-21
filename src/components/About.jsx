import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart, Factory, Leaf } from 'lucide-react';

const About = () => {
  const timeline = [
    { year: '1974', title: 'Founded', description: 'Started with a vision to deliver premium quality rice' },
    { year: '1985', title: 'Expansion', description: 'Expanded operations across multiple states' },
    { year: '2000', title: 'Global Reach', description: 'Began international exports' },
    { year: '2010', title: 'Modernization', description: 'Adopted advanced processing technology' },
    { year: '2024', title: 'Legacy', description: '50+ years of trust and excellence' },
  ];

  return (
    <section id="about" className="section-padding bg-white">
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
            Our Story
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            A Legacy of <span className="text-gradient">Excellence</span>
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            At Pan India Foods, we proudly uphold a rich legacy spanning over five decades 
            in the food grains industry. Rooted in tradition, expertise, and an unwavering 
            commitment to quality.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800"
                alt="Rice Fields"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/50 to-transparent" />
            </div>
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
            >
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-8 h-8 text-rice-gold" />
                <span className="font-serif text-2xl font-bold text-gradient">
                  50+
                </span>
              </div>
              <p className="text-organic-brown font-medium">Years of Trust</p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-3xl font-bold mb-6">
              Rooted in Tradition, Growing with Innovation
            </h3>
            <p className="text-organic-brown/80 mb-6 leading-relaxed">
              Our journey reflects generations of trust and excellence. From humble beginnings 
              to becoming a leading name in the industry, we have remained committed to 
              delivering the finest quality rice and food grains to millions of households.
            </p>
            <p className="text-organic-brown/80 mb-8 leading-relaxed">
              What started as a family dream has evolved into a global enterprise, but our 
              core values remain unchanged – purity, quality, and customer satisfaction above all.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, title: 'Family Owned', desc: '3 generations of expertise' },
                { icon: Globe, title: 'Global Reach', description: 'Exporting to 25+ countries' },
                { icon: Factory, title: 'Modern Facilities', desc: 'State-of-the-art processing' },
                { icon: Leaf, title: 'Sustainable', desc: 'Eco-friendly practices' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex items-start gap-3 p-4 bg-soft-beige/50 rounded-xl"
                >
                  <feature.icon className="w-6 h-6 text-rice-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-organic-brown/70">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <h3 className="font-serif text-3xl font-bold text-center mb-12">
            Our Journey Through Time
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-rice-gold to-deep-green hidden lg:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1">
                    <div className="glass-card p-6 rounded-2xl">
                      <span className="text-rice-gold font-serif text-2xl font-bold">
                        {item.year}
                      </span>
                      <h4 className="font-semibold text-xl mt-2 mb-2">{item.title}</h4>
                      <p className="text-organic-brown/70">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex w-12 h-12 bg-rice-gold rounded-full items-center justify-center text-white font-bold z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
