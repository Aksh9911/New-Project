import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      alt: 'Golden Rice Fields',
      category: 'Fields',
      title: 'Golden Rice Fields'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
      alt: 'Premium Rice Grains',
      category: 'Products',
      title: 'Premium Rice Grains'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1565636208753-7e8b93b8d9d6?w=800',
      alt: 'Modern Processing Facility',
      category: 'Facility',
      title: 'Modern Processing Facility'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
      alt: 'Harvest Time',
      category: 'Fields',
      title: 'Harvest Time'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
      alt: 'Quality Testing Lab',
      category: 'Facility',
      title: 'Quality Testing Lab'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800',
      alt: 'Packaging Process',
      category: 'Packaging',
      title: 'Packaging Process'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800',
      alt: 'Organic Brown Rice',
      category: 'Products',
      title: 'Organic Brown Rice'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800',
      alt: 'Export Container',
      category: 'Export',
      title: 'Export Container'
    },
  ];

  const categories = ['All', 'Fields', 'Products', 'Facility', 'Packaging', 'Export'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="section-padding bg-white">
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
            Gallery
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            Visual <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            Explore our world through images - from golden rice fields to 
            state-of-the-art processing facilities.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-rice-gold text-white shadow-lg'
                  : 'bg-cream text-organic-brown hover:bg-soft-beige'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <motion.img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs text-rice-gold font-semibold uppercase">
                    {item.category}
                  </span>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            >
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </motion.button>
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl w-full"
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-auto rounded-2xl"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-white font-serif text-2xl font-bold">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-400 mt-2">{selectedImage.category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
