import React from 'react';

import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CuratedCollections = () => {
  const collections = [
    {
      id: 1,
      title: "Creative Professional",
      description: "Premium tools for designers, photographers, and content creators who demand excellence",
      productCount: 24,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
      icon: "Palette",
      gradient: "from-purple-600 to-pink-600",
      products: ["MacBook Pro", "iPad Pro", "Apple Pencil", "Studio Display"],
      featured: true
    },
    {
      id: 2,
      title: "Smart Home",
      description: "Connected devices that transform your living space into an intelligent ecosystem",
      productCount: 18,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      icon: "Home",
      gradient: "from-blue-600 to-cyan-600",
      products: ["HomePod", "Apple TV", "Smart Lights", "Security Cameras"],
      featured: false
    },
    {
      id: 3,
      title: "Mobile Productivity",
      description: "Essential gadgets for professionals who work on the go and never compromise",
      productCount: 32,
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=400&fit=crop",
      icon: "Smartphone",
      gradient: "from-green-600 to-emerald-600",
      products: ["iPhone 15 Pro", "AirPods Pro", "MagSafe Charger", "Portable SSD"],
      featured: false
    },
    {
      id: 4,
      title: "Gaming Excellence",
      description: "High-performance gear for gamers who settle for nothing less than victory",
      productCount: 28,
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      icon: "Gamepad2",
      gradient: "from-red-600 to-orange-600",
      products: ["Gaming Headset", "Mechanical Keyboard", "Gaming Mouse", "Monitor"],
      featured: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Curated Collections
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Thoughtfully assembled product ecosystems designed for specific lifestyles and professional needs
          </p>
        </motion.div>

        {/* Collections Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {collections?.map((collection, index) => (
            <motion.div
              key={collection?.id}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-3xl ${
                collection?.featured ? 'lg:col-span-2' : ''
              }`}
            >
              <div className={`relative h-96 ${collection?.featured ? 'lg:h-80' : ''}`}>
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={collection?.image}
                    alt={collection?.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${collection?.gradient} opacity-80`} />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-8 text-white">
                  <div>
                    {/* Icon & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <Icon name={collection?.icon} size={28} />
                      </div>
                      {collection?.featured && (
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div className="mb-6">
                      <h3 className="text-3xl lg:text-4xl font-bold mb-3">
                        {collection?.title}
                      </h3>
                      <p className="text-lg text-white/90 max-w-lg">
                        {collection?.description}
                      </p>
                    </div>

                    {/* Product Preview */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {collection?.products?.map((product, idx) => (
                          <span
                            key={idx}
                            className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm"
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-medium">
                        {collection?.productCount} Products
                      </span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={16} className="fill-current text-yellow-400" />
                        <span className="text-sm">4.8+ Rating</span>
                      </div>
                    </div>

                    <Button
                      variant="default"
                      className="bg-white text-black hover:bg-gray-100 group-hover:translate-x-2 transition-transform duration-300"
                    >
                      Explore Collection
                      <Icon name="ArrowRight" size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { label: "Curated Products", value: "500+" },
            { label: "Happy Customers", value: "50K+" },
            { label: "Expert Reviews", value: "1,200+" },
            { label: "Satisfaction Rate", value: "98%" }
          ]?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                {stat?.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat?.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our expert curation team is constantly discovering new products. Get personalized recommendations based on your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg">
                <Icon name="MessageCircle" size={20} className="mr-2" />
                Get Personal Recommendations
              </Button>
              <Button variant="outline" size="lg">
                <Icon name="Bell" size={20} className="mr-2" />
                Notify Me of New Collections
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CuratedCollections;