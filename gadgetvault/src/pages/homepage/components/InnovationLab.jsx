import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const InnovationLab = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const upcomingProducts = [
    {
      id: 1,
      name: "Apple Vision Pro 2",
      category: "AR/VR",
      launchDate: "Q2 2024",
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=300&fit=crop",
      description: "Next-generation spatial computing with enhanced resolution and all-day battery life",
      features: ["8K per eye", "All-day battery", "Lighter design", "Hand tracking 2.0"],
      earlyAccessSpots: 127,
      totalSpots: 500,
      status: "Coming Soon"
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      category: "Smartphones",
      launchDate: "January 2024",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
      description: "Revolutionary AI-powered photography and titanium construction",
      features: ["200MP AI Camera", "Titanium Build", "S Pen Pro", "7 years updates"],
      earlyAccessSpots: 89,
      totalSpots: 300,
      status: "Pre-order"
    },
    {
      id: 3,
      name: "MacBook Air 15\" M4",
      category: "Laptops",
      launchDate: "March 2024",
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
      description: "Ultra-thin design meets unprecedented performance with the new M4 chip",
      features: ["M4 Chip", "20hr battery", "Liquid Retina XDR", "Midnight color"],
      earlyAccessSpots: 203,
      totalSpots: 400,
      status: "Beta Testing"
    }
  ];

  const handleEarlyAccess = (productId) => {
    // Mock early access signup
    console.log(`Signed up for early access to product ${productId}`);
  };

  const handleNewsletterSignup = (e) => {
    e?.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/5 to-transparent rounded-full" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Icon name="Zap" size={20} className="text-yellow-400" />
            <span className="text-sm font-semibold">Innovation Lab</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            The Future is
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Almost Here
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Get exclusive early access to cutting-edge technology before it hits the market. Join our innovation community.
          </p>
        </motion.div>

        {/* Upcoming Products */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {upcomingProducts?.map((product, index) => (
            <motion.div
              key={product?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300">
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product?.status === 'Pre-order' ?'bg-green-500/90 text-white' 
                        : product?.status === 'Beta Testing' ?'bg-blue-500/90 text-white' :'bg-yellow-500/90 text-black'
                    }`}>
                      {product?.status}
                    </span>
                  </div>

                  {/* Launch Date */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {product?.launchDate}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-blue-400">
                        {product?.category}
                      </span>
                      <Icon name="Sparkles" size={16} className="text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {product?.name}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {product?.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-white">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {product?.features?.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-1">
                          <Icon name="Check" size={12} className="text-green-400" />
                          <span className="text-xs text-white/70">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Early Access Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Early Access Spots</span>
                      <span className="text-white font-medium">
                        {product?.earlyAccessSpots}/{product?.totalSpots}
                      </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(product?.earlyAccessSpots / product?.totalSpots) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant="default"
                    fullWidth
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => handleEarlyAccess(product?.id)}
                  >
                    <Icon name="Zap" size={16} className="mr-2" />
                    Join Early Access
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 lg:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Stay Ahead of the Curve
            </h3>
            <p className="text-white/80 max-w-2xl mx-auto">
              Be the first to know about breakthrough technologies, exclusive previews, and early access opportunities. Join our innovation community.
            </p>
          </div>

          <form onSubmit={handleNewsletterSignup} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                required
              />
              <Button
                type="submit"
                variant="default"
                className="bg-white text-black hover:bg-gray-100"
                disabled={isSubscribed}
              >
                {isSubscribed ? (
                  <>
                    <Icon name="Check" size={16} className="mr-2" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Icon name="Bell" size={16} className="mr-2" />
                    Notify Me
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: "Zap",
                title: "Early Access",
                description: "Get products before public release"
              },
              {
                icon: "Star",
                title: "Exclusive Previews",
                description: "Behind-the-scenes product development"
              },
              {
                icon: "Gift",
                title: "Special Offers",
                description: "Member-only discounts and bundles"
              }
            ]?.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Icon name={benefit?.icon} size={24} className="text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {benefit?.title}
                </h4>
                <p className="text-white/70 text-sm">
                  {benefit?.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Innovation Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { label: "Products in Pipeline", value: "24" },
            { label: "Beta Testers", value: "5K+" },
            { label: "Innovation Partners", value: "12" },
            { label: "Success Rate", value: "94%" }
          ]?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat?.value}
              </div>
              <div className="text-white/70 font-medium">
                {stat?.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default InnovationLab;