import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const featuredProducts = [
    {
      id: 1,
      name: "iPad Pro 12.9\"",
      category: "Tablets",
      price: "$1,099",
      originalPrice: "$1,299",
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
      badge: "Best Seller",
      badgeColor: "bg-green-500",
      specs: ["M2 Chip", "12.9\" Liquid Retina", "Wi-Fi 6E"],
      rating: 4.9,
      reviews: 2847
    },
    {
      id: 2,
      name: "Sony WH-1000XM5",
      category: "Audio",
      price: "$399",
      originalPrice: "$449",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
      badge: "Editor\'s Choice",
      badgeColor: "bg-purple-500",
      specs: ["30hr Battery", "Industry-leading ANC", "Multipoint Connection"],
      rating: 4.8,
      reviews: 1923
    },
    {
      id: 3,
      name: "Apple Watch Ultra 2",
      category: "Wearables",
      price: "$799",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
      badge: "New",
      badgeColor: "bg-blue-500",
      specs: ["49mm Titanium", "Action Button", "100m Water Resistant"],
      rating: 4.7,
      reviews: 856
    },
    {
      id: 4,
      name: "MacBook Air 15\"",
      category: "Laptops",
      price: "$1,299",
      originalPrice: "$1,499",
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop",
      badge: "Popular",
      badgeColor: "bg-orange-500",
      specs: ["M3 Chip", "15.3\" Display", "18hr Battery"],
      rating: 4.9,
      reviews: 3241
    },
    {
      id: 5,
      name: "iPhone 15",
      category: "Smartphones",
      price: "$799",
      originalPrice: "$899",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      badge: "Hot Deal",
      badgeColor: "bg-red-500",
      specs: ["A16 Bionic", "48MP Camera", "USB-C"],
      rating: 4.8,
      reviews: 5672
    },
    {
      id: 6,
      name: "Samsung Galaxy Tab S9",
      category: "Tablets",
      price: "$899",
      originalPrice: "$999",
      image: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=400&h=400&fit=crop",
      badge: "Limited",
      badgeColor: "bg-gray-500",
      specs: ["Snapdragon 8 Gen 2", "11\" AMOLED", "S Pen Included"],
      rating: 4.6,
      reviews: 1456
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
    <section className="py-20 bg-surface">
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
            Featured Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Handpicked premium gadgets that represent the pinnacle of innovation, design, and performance
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredProducts?.map((product) => (
            <motion.div
              key={product?.id}
              variants={itemVariants}
              onHoverStart={() => setHoveredProduct(product?.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="group relative"
            >
              <div className="bg-card rounded-2xl overflow-hidden premium-shadow hover:premium-shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <Image
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Badge */}
                  <div className={`absolute top-4 left-4 ${product?.badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {product?.badge}
                  </div>

                  {/* Quick Actions */}
                  <div className={`absolute top-4 right-4 flex flex-col space-y-2 transition-all duration-300 ${
                    hoveredProduct === product?.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}>
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-primary transition-colors duration-200">
                      <Icon name="Heart" size={18} />
                    </button>
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-primary transition-colors duration-200">
                      <Icon name="Eye" size={18} />
                    </button>
                  </div>

                  {/* Hover Overlay */}
                  <div className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-all duration-300 ${
                    hoveredProduct === product?.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <Button
                      variant="default"
                      className="bg-white text-black hover:bg-gray-100 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <Icon name="ShoppingCart" size={16} className="mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {product?.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                    {product?.name}
                  </h3>

                  {/* Specs */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {product?.specs?.map((spec, index) => (
                        <span
                          key={index}
                          className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          className={`${
                            i < Math.floor(product?.rating)
                              ? 'text-yellow-400 fill-current' :'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground ml-2">
                      {product?.rating} ({product?.reviews?.toLocaleString()} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-card-foreground">
                        {product?.price}
                      </span>
                      {product?.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          {product?.originalPrice}
                        </span>
                      )}
                    </div>
                    <Link
                      to="/product-detail"
                      className="text-primary hover:text-primary/80 font-medium text-sm flex items-center"
                    >
                      View Details
                      <Icon name="ArrowRight" size={14} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="border-2"
          >
            <Icon name="Grid3X3" size={20} className="mr-2" />
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;