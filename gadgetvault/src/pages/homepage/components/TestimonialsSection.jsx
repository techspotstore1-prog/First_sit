import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Creative Director",
      company: "Design Studio Pro",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `GadgetVault completely transformed my creative workflow. The MacBook Pro and iPad Pro combo they recommended works seamlessly together. The expert curation saved me weeks of research, and the quality is exactly what they promised.`,
      rating: 5,
      setup: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop",
      products: ["MacBook Pro 16\"", "iPad Pro 12.9\"", "Apple Pencil", "Studio Display"],
      verified: true
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Software Engineer",
      company: "TechFlow Inc",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `The mobile productivity collection is a game-changer. Working remotely has never been this efficient. Every product works perfectly together, and the build quality exceeds expectations. Worth every penny for the productivity boost.`,
      rating: 5,
      setup: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
      products: ["iPhone 15 Pro", "AirPods Pro", "MagSafe Battery", "Portable SSD"],
      verified: true
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Content Creator",
      company: "Digital Nomad",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `I've been a customer for two years now, and GadgetVault consistently delivers premium quality. Their smart home collection turned my apartment into a tech paradise. The customer service is exceptional - they really care about your experience.`,
      rating: 5,
      setup: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      products: ["HomePod mini", "Apple TV 4K", "Smart Lights", "Security Camera"],
      verified: true
    },
    {
      id: 4,
      name: "David Kim",
      role: "Gaming Enthusiast",
      company: "Esports Team",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `The gaming excellence collection gave me the competitive edge I needed. Every component is perfectly matched for performance. The mechanical keyboard and gaming mouse combo is incredibly responsive. My gameplay improved significantly.`,
      rating: 5,
      setup: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      products: ["Gaming Headset", "Mechanical Keyboard", "Gaming Mouse", "4K Monitor"],
      verified: true
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-surface to-background">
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
            Real Stories, Real Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how our curated technology solutions have transformed workflows and enhanced lives
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Setup Image */}
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden premium-shadow-lg">
                  <Image
                    src={testimonials?.[activeTestimonial]?.setup}
                    alt={`${testimonials?.[activeTestimonial]?.name}'s setup`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Product Tags */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex flex-wrap gap-2">
                    {testimonials?.[activeTestimonial]?.products?.slice(0, 3)?.map((product, index) => (
                      <span
                        key={index}
                        className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {product}
                      </span>
                    ))}
                    {testimonials?.[activeTestimonial]?.products?.length > 3 && (
                      <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        +{testimonials?.[activeTestimonial]?.products?.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="space-y-8">
                {/* Quote */}
                <div className="relative">
                  <Icon
                    name="Quote"
                    size={48}
                    className="text-primary/20 absolute -top-4 -left-2"
                  />
                  <blockquote className="text-2xl lg:text-3xl font-medium text-foreground leading-relaxed pl-8">
                    "{testimonials?.[activeTestimonial]?.content}"
                  </blockquote>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={20}
                        className="text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground font-medium">5.0 out of 5</span>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={testimonials?.[activeTestimonial]?.avatar}
                      alt={testimonials?.[activeTestimonial]?.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    {testimonials?.[activeTestimonial]?.verified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Icon name="Check" size={12} className="text-white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground">
                      {testimonials?.[activeTestimonial]?.name}
                    </h4>
                    <p className="text-muted-foreground">
                      {testimonials?.[activeTestimonial]?.role} at {testimonials?.[activeTestimonial]?.company}
                    </p>
                  </div>
                </div>

                {/* Products Used */}
                <div className="bg-muted/50 rounded-2xl p-6">
                  <h5 className="font-semibold text-foreground mb-3">Products in this setup:</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {testimonials?.[activeTestimonial]?.products?.map((product, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={16} className="text-green-500" />
                        <span className="text-sm text-muted-foreground">{product}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center mt-12 space-x-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full"
            >
              <Icon name="ChevronLeft" size={20} />
            </Button>

            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial
                      ? 'bg-primary scale-125' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full"
            >
              <Icon name="ChevronRight" size={20} />
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: "Shield",
              title: "Verified Reviews",
              description: "All testimonials from verified customers with real purchases"
            },
            {
              icon: "Award",
              title: "Expert Curation",
              description: "Products selected by technology experts and industry professionals"
            },
            {
              icon: "Users",
              title: "Community Driven",
              description: "Join 50,000+ satisfied customers in our tech community"
            }
          ]?.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name={feature?.icon} size={28} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature?.title}
              </h3>
              <p className="text-muted-foreground">
                {feature?.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;