import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, Award, Leaf, Clock, Users, Globe, CheckCircle, Package } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Premium Quality Assurance',
      description: 'Every grain undergoes rigorous quality testing to ensure only the finest reaches your table.',
      color: 'from-rice-gold to-amber-600'
    },
    {
      icon: Leaf,
      title: 'Hygienic Processing',
      description: 'State-of-the-art processing facilities with strict hygiene standards and quality control.',
      color: 'from-deep-green to-emerald-600'
    },
    {
      icon: Package,
      title: 'Advanced Packaging',
      description: 'Modern packaging solutions that preserve freshness and extend shelf life.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Globe,
      title: 'Export Standards',
      description: 'Compliant with international export standards and certifications for global markets.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      title: 'Farm Fresh Products',
      description: 'Direct sourcing from trusted farmers to ensure freshness and quality.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Users,
      title: 'Trusted Legacy',
      description: '50+ years of trust and excellence in the food grains industry.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      description: 'Environmentally responsible sourcing practices that support sustainable agriculture.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Efficient logistics network ensuring on-time delivery every time.',
      color: 'from-red-500 to-red-600'
    },
  ];

  return (
    <section id="why-choose-us" className="section-padding bg-white">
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
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            The Pan India <span className="text-gradient">Advantage</span>
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            Experience the difference with our commitment to quality, innovation, 
            and customer satisfaction that sets us apart.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="glass-card p-8 rounded-3xl h-full relative overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 relative z-10`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-organic-brown/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rice-gold to-deep-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-rice-gold/10 to-deep-green/10 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: CheckCircle, label: 'ISO Certified', desc: 'Quality Management' },
                { icon: Globe, label: 'Export Approved', desc: 'Global Standards' },
                { icon: Shield, label: 'Quality Tested', desc: 'Lab Verified' },
                { icon: Award, label: 'Award Winning', desc: 'Industry Recognized' },
              ].map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <badge.icon className="w-8 h-8 text-rice-gold" />
                  </motion.div>
                  <h4 className="font-semibold text-lg mb-1">{badge.label}</h4>
                  <p className="text-sm text-organic-brown/70">{badge.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
