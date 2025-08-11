import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const brandPartners = [
    {
      name: "Apple",
      logo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=120&h=60&fit=crop",
      description: "Authorized Premium Reseller"
    },
    {
      name: "Samsung",
      logo: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&h=60&fit=crop",
      description: "Official Partner"
    },
    {
      name: "Sony",
      logo: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=120&h=60&fit=crop",
      description: "Premium Dealer"
    },
    {
      name: "Microsoft",
      logo: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=120&h=60&fit=crop",
      description: "Certified Retailer"
    },
    {
      name: "Google",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&h=60&fit=crop",
      description: "Authorized Seller"
    },
    {
      name: "Meta",
      logo: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=120&h=60&fit=crop",
      description: "Official Distributor"
    }
  ];

  const certifications = [
    {
      icon: "Shield",
      title: "SSL Secured",
      description: "256-bit encryption"
    },
    {
      icon: "Award",
      title: "Verified Authentic",
      description: "100% genuine products"
    },
    {
      icon: "Truck",
      title: "Fast Shipping",
      description: "Free 2-day delivery"
    },
    {
      icon: "RotateCcw",
      title: "Easy Returns",
      description: "30-day return policy"
    }
  ];

  const mediaFeatures = [
    {
      publication: "TechCrunch",
      quote: "GadgetVault sets the gold standard for premium tech retail",
      author: "Sarah Johnson",
      date: "Dec 2023"
    },
    {
      publication: "The Verge",
      quote: "The most curated tech shopping experience we\'ve seen",
      author: "Michael Chen",
      date: "Nov 2023"
    },
    {
      publication: "Wired",
      quote: "Where technology meets exceptional customer experience",
      author: "Alex Rivera",
      date: "Oct 2023"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Official partnerships and certifications that guarantee authenticity and quality
          </p>
        </motion.div>

        {/* Brand Partners */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16"
        >
          {brandPartners?.map((partner, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group text-center"
            >
              <div className="bg-card rounded-2xl p-6 premium-shadow hover:premium-shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                <div className="w-16 h-8 mx-auto mb-3 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <Image
                    src={partner?.logo}
                    alt={partner?.name}
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {partner?.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {partner?.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {certifications?.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name={cert?.icon} size={28} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {cert?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {cert?.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Media Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-surface to-muted/30 rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Featured in Leading Tech Publications
            </h3>
            <p className="text-muted-foreground">
              Recognized by industry experts and technology journalists
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {mediaFeatures?.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 premium-shadow"
              >
                <div className="mb-4">
                  <Icon name="Quote" size={24} className="text-primary/30" />
                </div>
                <blockquote className="text-card-foreground font-medium mb-4 leading-relaxed">
                  "{feature?.quote}"
                </blockquote>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {feature?.author}
                    </div>
                    <div className="text-primary font-medium text-sm">
                      {feature?.publication}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {feature?.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { 
              icon: "Users", 
              value: "50,000+", 
              label: "Happy Customers",
              color: "text-blue-500"
            },
            { 
              icon: "Star", 
              value: "4.9/5", 
              label: "Average Rating",
              color: "text-yellow-500"
            },
            { 
              icon: "Package", 
              value: "100K+", 
              label: "Orders Delivered",
              color: "text-green-500"
            },
            { 
              icon: "Award", 
              value: "98%", 
              label: "Satisfaction Rate",
              color: "text-purple-500"
            }
          ]?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={28} className={stat?.color} />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">
                {stat?.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat?.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Security Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60"
        >
          {[
            "SSL Certificate",
            "PCI DSS Compliant",
            "Norton Secured",
            "McAfee Secure",
            "BBB Accredited",
            "TrustPilot Verified"
          ]?.map((badge, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-green-500" />
              <span className="text-sm font-medium text-muted-foreground">
                {badge}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;