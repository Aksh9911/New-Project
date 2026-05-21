import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Package } from 'lucide-react';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Premium Basmati Rice',
      category: 'basmati',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
      description: 'Extra-long grain with aromatic fragrance and superior taste',
      features: ['Aromatic', 'Extra Long Grain', 'Aged 2+ Years'],
      price: 'Premium'
    },
    {
      id: 2,
      name: 'Golden Long Grain',
      category: 'long-grain',
      image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600',
      description: 'Perfect for everyday cooking with excellent texture',
      features: ['Non-Sticky', 'Fluffy Texture', 'Quick Cook'],
      price: 'Standard'
    },
    {
      id: 3,
      name: 'Organic Brown Rice',
      category: 'organic',
      image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600',
      description: '100% organic, nutrient-rich whole grain rice',
      features: ['100% Organic', 'High Fiber', 'Nutrient Rich'],
      price: 'Premium'
    },
    {
      id: 4,
      name: 'Steam Rice',
      category: 'steam',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
      description: 'Steam processed for enhanced nutritional value',
      features: ['Steam Processed', 'High Nutrition', 'Easy Digest'],
      price: 'Standard'
    },
    {
      id: 5,
      name: 'Raw Rice',
      category: 'raw',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600',
      description: 'Traditional raw rice for authentic taste',
      features: ['Traditional', 'Authentic Taste', 'Natural'],
      price: 'Standard'
    },
    {
      id: 6,
      name: 'Export Quality Basmati',
      category: 'export',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
      description: 'International grade quality for global markets',
      features: ['Export Grade', 'ISO Certified', 'Global Standard'],
      price: 'Premium'
    },
  ];

  const filters = [
    { id: 'all', label: 'All Products' },
    { id: 'basmati', label: 'Basmati' },
    { id: 'long-grain', label: 'Long Grain' },
    { id: 'organic', label: 'Organic' },
    { id: 'steam', label: 'Steam' },
    { id: 'raw', label: 'Raw' },
    { id: 'export', label: 'Export Quality' },
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section id="products" className="section-padding bg-cream">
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
            Our Products
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">
            Premium <span className="text-gradient">Rice Collection</span>
          </h2>
          <p className="text-lg text-organic-brown/80 max-w-3xl mx-auto">
            Discover our range of premium quality rice varieties, carefully sourced 
            and processed to deliver excellence in every grain.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-rice-gold text-white shadow-lg'
                  : 'bg-white text-organic-brown hover:bg-soft-beige'
              }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="glass-card rounded-3xl overflow-hidden h-full">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 left-4 right-4"
                    >
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="w-full bg-white text-deep-green py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-rice-gold hover:text-white transition-colors"
                      >
                        Quick View <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.price === 'Premium' 
                          ? 'bg-rice-gold/20 text-rice-gold' 
                          : 'bg-deep-green/20 text-deep-green'
                      }`}>
                        {product.price}
                      </span>
                      <div className="flex items-center gap-1 text-rice-gold">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium">4.9</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2">{product.name}</h3>
                    <p className="text-organic-brown/70 text-sm mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, index) => (
                        <span
                          key={index}
                          className="text-xs bg-soft-beige/50 px-2 py-1 rounded-md text-organic-brown"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                    >
                      ✕
                    </button>
                    <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
                      selectedProduct.price === 'Premium' 
                        ? 'bg-rice-gold/20 text-rice-gold' 
                        : 'bg-deep-green/20 text-deep-green'
                    }`}>
                      {selectedProduct.price} Quality
                    </span>
                    <h3 className="font-serif text-3xl font-bold mb-4">{selectedProduct.name}</h3>
                    <p className="text-organic-brown/80 mb-6">{selectedProduct.description}</p>
                    <div className="space-y-3 mb-8">
                      {selectedProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Package className="w-5 h-5 text-rice-gold" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full bg-rice-gold text-white py-4 rounded-xl font-semibold hover:bg-deep-green transition-colors">
                      Request Quote
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Products;
