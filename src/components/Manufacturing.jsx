import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Factory, Microscope, Package, Truck, Shield, Award, ChevronRight } from 'lucide-react';

const Manufacturing = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      icon: Factory,
      title: 'Sourcing',
      description: 'Direct sourcing from trusted farmers across India',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600'
    },
    {
      icon: Microscope,
      title: 'Quality Testing',
      description: 'Rigorous lab testing for purity and quality',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600'
    },
    {
      icon: Factory,
      title: 'Processing',
      description: 'Advanced milling and processing technology',
      image: 'https://images.unsplash.com/photo-1565636208753-7e8b93b8d9d6?w=600'
    },
    {
      icon: Package,
      title: 'Packaging',
      description: 'Hygienic packaging in modern facilities',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600'
    },
    {
      icon: Truck,
      title: 'Distribution',
      description: 'Efficient logistics for timely delivery',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600'
    },
  ];

  return (
    <section id="manufacturing" className="section-padding bg-elegant-black text-white">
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
            Manufacturing Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            Quality at Every <span className="text-gradient">Step</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Our state-of-the-art manufacturing facilities ensure that every grain 
            meets the highest standards of quality and hygiene.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Interactive Steps */}
          <div className="space-y-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setActiveStep(index)}
                className={`cursor-pointer p-6 rounded-2xl transition-all ${
                  activeStep === index
                    ? 'bg-rice-gold text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      activeStep === index ? 'bg-white text-rice-gold' : 'bg-rice-gold/20'
                    }`}
                  >
                    <step.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{step.title}</h3>
                    <p className={`text-sm ${activeStep === index ? 'text-white/80' : 'text-gray-400'}`}>
                      {step.description}
                    </p>
                  </div>
                  {activeStep === index && (
                    <ChevronRight className="w-6 h-6" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right - Image Display */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={processSteps[activeStep].image}
                alt={processSteps[activeStep].title}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-elegant-black/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-serif text-2xl font-bold mb-2">
                  {processSteps[activeStep].title}
                </h3>
                <p className="text-gray-300">{processSteps[activeStep].description}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-serif text-3xl font-bold text-center mb-12">
            Certifications & Standards
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: 'ISO 9001:2015', desc: 'Quality Management System' },
              { icon: Shield, title: 'FSSAI Certified', desc: 'Food Safety Standards' },
              { icon: Shield, title: 'Export License', desc: 'International Trade Certified' },
              { icon: Microscope, title: 'Lab Tested', desc: 'Quality Assurance' },
              { icon: Package, title: 'HACCP', desc: 'Food Safety Management' },
              { icon: Factory, title: 'GMP Certified', desc: 'Good Manufacturing Practices' },
            ].map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-2xl text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 mx-auto mb-4 bg-rice-gold/20 rounded-full flex items-center justify-center"
                >
                  <cert.icon className="w-8 h-8 text-rice-gold" />
                </motion.div>
                <h4 className="font-semibold text-lg mb-2">{cert.title}</h4>
                <p className="text-sm text-gray-400">{cert.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Manufacturing;
