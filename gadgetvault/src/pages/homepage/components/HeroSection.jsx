import React, { useState, useEffect } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      tagline: "Titanium. So strong. So light. So Pro.",
      description: "The ultimate iPhone experience with titanium design, A17 Pro chip, and revolutionary camera system.",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop",
      gradient: "from-slate-900 via-purple-900 to-slate-900",
      price: "$1,199"
    },
    {
      id: 2,
      name: "MacBook Pro 16\"",
      tagline: "Mind-blowing. Head-turning.",
      description: "Supercharged by M3 Pro and M3 Max chips. Built for all the ways you work and play.",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
      gradient: "from-gray-900 via-gray-800 to-black",
      price: "$2,499"
    },
    {
      id: 3,
      name: "AirPods Pro (3rd Gen)",
      tagline: "Adaptive Audio. Now playing.",
      description: "Personalized spatial audio with dynamic head tracking for an immersive listening experience.",
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&h=600&fit=crop",
      gradient: "from-blue-900 via-indigo-900 to-purple-900",
      price: "$249"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroProducts?.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroProducts?.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroProducts?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroProducts?.length) % heroProducts?.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 bg-gradient-to-br ${heroProducts?.[currentSlide]?.gradient}`}
        />
      </AnimatePresence>
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                className="text-5xl lg:text-7xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Technology That
                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Transforms
                </span>
              </motion.h1>
              
              <motion.p
                className="text-xl lg:text-2xl text-gray-300 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Curated excellence meets innovative design. Discover premium gadgets that enhance your digital lifestyle.
              </motion.p>
            </div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="space-y-2">
                <h2 className="text-2xl lg:text-3xl font-semibold">
                  {heroProducts?.[currentSlide]?.name}
                </h2>
                <p className="text-lg text-blue-400 font-medium">
                  {heroProducts?.[currentSlide]?.tagline}
                </p>
                <p className="text-gray-300 max-w-lg">
                  {heroProducts?.[currentSlide]?.description}
                </p>
                <p className="text-2xl font-bold text-white">
                  Starting at {heroProducts?.[currentSlide]?.price}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-white text-black hover:bg-gray-100"
                >
                  <Icon name="Sparkles" size={20} className="mr-2" />
                  Explore Collections
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-black"
                >
                  <Icon name="Zap" size={20} className="mr-2" />
                  New Arrivals
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Product Image */}
          <motion.div
            key={`image-${currentSlide}`}
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
              <Image
                src={heroProducts?.[currentSlide]?.image}
                alt={heroProducts?.[currentSlide]?.name}
                className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-6">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
          >
            <Icon name="ChevronLeft" size={20} />
          </button>

          <div className="flex space-x-2">
            {heroProducts?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-white scale-125' :'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
          >
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>
      </div>
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 right-8 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center space-y-2 text-white/60">
          <span className="text-sm font-medium">Scroll</span>
          <Icon name="ChevronDown" size={20} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;