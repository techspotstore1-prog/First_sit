import React from 'react';
import Header from '../../components/ui/Header';
import ProductGallery from './components/ProductGallery';
import ProductInfo from './components/ProductInfo';
import ProductTabs from './components/ProductTabs';
import ExpertTake from './components/ExpertTake';
import RealUserStories from './components/RealUserStories';
import SmartRecommendations from './components/SmartRecommendations';

const ProductDetail = () => {
  // Mock product data
  const product = {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    tagline: "Titanium. So strong. So light. So Pro.",
    category: "Smartphones",
    isNew: true,
    rating: 4.8,
    reviewCount: 2847,
    mainImage: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1695048071610-cce8e1c0b5c8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1695048071610-cce8e1c0b5c8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop"
    ],
    variants: [
      {
        id: "128gb-natural",
        storage: "128GB",
        color: "Natural Titanium",
        price: 999,
        originalPrice: 1099,
        discount: 100
      },
      {
        id: "256gb-natural",
        storage: "256GB",
        color: "Natural Titanium",
        price: 1199,
        originalPrice: null,
        discount: null
      },
      {
        id: "512gb-natural",
        storage: "512GB",
        color: "Natural Titanium",
        price: 1399,
        originalPrice: null,
        discount: null
      }
    ],
    whyItMatters: `The iPhone 15 Pro represents a quantum leap in mobile technology, combining the strength of aerospace-grade titanium with the intelligence of the A17 Pro chip. This isn't just a phone upgrade—it's a complete reimagining of what's possible in your pocket. From professional-grade photography to desktop-class gaming, the iPhone 15 Pro transforms how you create, connect, and experience the world around you.`,
    keyFeatures: [
      {
        icon: "Zap",
        title: "A17 Pro Chip",
        description: "3nm technology delivers unprecedented performance and efficiency for demanding tasks"
      },
      {
        icon: "Camera",
        title: "Pro Camera System",
        description: "48MP Main camera with 2x Telephoto and advanced computational photography"
      },
      {
        icon: "Smartphone",
        title: "Titanium Design",
        description: "Aerospace-grade titanium construction that\'s incredibly strong yet remarkably light"
      },
      {
        icon: "Gamepad2",
        title: "Console Gaming",
        description: "Hardware-accelerated ray tracing brings console-quality games to mobile"
      }
    ],
    perfectPairings: [
      {
        name: "AirPods Pro (2nd Gen)",
        description: "Adaptive Audio and Personalized Spatial Audio",
        price: 249,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop"
      },
      {
        name: "MagSafe Charger",
        description: "Wireless charging up to 15W",
        price: 39,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop"
      },
      {
        name: "iPhone 15 Pro Case",
        description: "Premium leather with MagSafe compatibility",
        price: 59,
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop"
      }
    ],
    specifications: {
      display: {
        size: "6.1-inch Super Retina XDR",
        resolution: "2556 x 1179 pixels",
        technology: "OLED with ProMotion",
        brightness: "1000 nits typical, 2000 nits peak"
      },
      performance: {
        chip: "A17 Pro with 6-core CPU",
        gpu: "6-core GPU with ray tracing",
        neuralEngine: "16-core Neural Engine",
        memory: "8GB RAM"
      },
      camera: {
        main: "48MP f/1.78 with sensor-shift OIS",
        ultraWide: "13MP f/2.2 with 120° field of view",
        telephoto: "12MP f/2.8 with 3x optical zoom",
        frontCamera: "12MP TrueDepth with autofocus"
      },
      connectivity: {
        cellular: "5G (sub-6 GHz and mmWave)",
        wifi: "Wi-Fi 6E (802.11ax)",
        bluetooth: "Bluetooth 5.3",
        connector: "USB-C with USB 3 support"
      }
    },
    ratingBreakdown: {
      5: 1823,
      4: 724,
      3: 198,
      2: 67,
      1: 35
    },
    reviews: [
      {
        author: "Sarah Chen",
        rating: 5,
        date: "December 15, 2024",
        content: `The titanium build quality is absolutely stunning. Coming from an iPhone 13 Pro, the weight difference is immediately noticeable - it feels premium but not heavy. The camera improvements are remarkable, especially in low light conditions. The Action Button is a game-changer for quick access to my most-used features.`,
        verified: true
      },
      {
        author: "Michael Rodriguez",
        rating: 5,
        date: "December 10, 2024",
        content: `As a mobile photographer, this camera system is incredible. The 48MP main sensor captures so much detail, and the computational photography features make every shot look professional. The new telephoto lens with 3x zoom is perfect for portraits. Battery life easily gets me through a full day of heavy usage.`,
        verified: true
      },
      {
        author: "Emma Thompson",
        rating: 4,
        date: "December 8, 2024",
        content: `Love the new design and the USB-C port finally! The performance is blazing fast, and gaming looks amazing with the new GPU. Only minor complaint is that some of my older Lightning accessories are now obsolete, but the transition to USB-C was inevitable and welcome.`,
        verified: true
      }
    ],
    compatibility: {
      systemRequirements: {
        ios: [
          "iOS 17 or later",
          "Compatible with all iPhone 15 Pro features",
          "Requires Apple ID for setup"
        ],
        accessories: [
          "MagSafe compatible accessories",
          "USB-C cables and adapters",
          "Qi wireless charging compatible"
        ]
      },
      devices: [
        {
          name: "Mac",
          icon: "Monitor",
          compatibility: "Universal Control, AirDrop, Handoff"
        },
        {
          name: "iPad",
          icon: "Tablet",
          compatibility: "Sidecar, Universal Clipboard, AirDrop"
        },
        {
          name: "Apple Watch",
          icon: "Watch",
          compatibility: "Unlock iPhone, Camera Remote, Continuity"
        },
        {
          name: "AirPods",
          icon: "Headphones",
          compatibility: "Automatic switching, Spatial Audio"
        },
        {
          name: "Apple TV",
          icon: "Tv",
          compatibility: "AirPlay, Remote app, Continuity Camera"
        },
        {
          name: "HomePod",
          icon: "Speaker",
          compatibility: "Handoff, Personal Requests, Intercom"
        }
      ]
    }
  };

  const expertReview = {
    expert: {
      name: "David Kim",
      title: "Senior Technology Editor",
      experience: "12+ years reviewing mobile technology",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    overallScore: 9.2,
    categoryScores: [
      { name: "Design & Build", score: 9.5 },
      { name: "Performance", score: 9.8 },
      { name: "Camera Quality", score: 9.0 },
      { name: "Battery Life", score: 8.5 },
      { name: "Value", score: 8.8 }
    ],
    summary: `The iPhone 15 Pro represents Apple's most significant design evolution in years. The titanium construction isn't just about aesthetics—it delivers a tangible improvement in daily handling while maintaining the premium feel Apple is known for. The A17 Pro chip sets new performance benchmarks, particularly in graphics-intensive tasks and AI processing. While the price point remains premium, the combination of build quality, performance, and ecosystem integration justifies the investment for users seeking the absolute best in mobile technology.`,
    pros: [
      "Exceptional titanium build quality with reduced weight",
      "A17 Pro chip delivers industry-leading performance",
      "Significant camera improvements, especially in low light",
      "USB-C adoption improves versatility and charging speed",
      "Action Button provides useful customization options"
    ],
    cons: [
      "Premium pricing may limit accessibility",
      "Lightning accessory compatibility requires adapters",
      "Battery life, while good, could be better for heavy users",
      "Some advanced features require learning curve"
    ],
    bottomLine: `The iPhone 15 Pro successfully balances innovation with refinement. Apple has addressed key user requests—USB-C, lighter weight, improved cameras—while pushing performance boundaries. This is the iPhone for users who demand the best and are willing to pay for meaningful improvements over previous generations.`,
    recommendation: "Highly Recommended",
    recommendationReason: "Best-in-class performance, premium build quality, and significant improvements over previous generation make this a standout choice for demanding users."
  };

  const userStories = [
    {
      user: {
        name: "Alex Rivera",
        profession: "Travel Photographer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
      },
      title: "Capturing the World in My Pocket",
      story: `I've been using the iPhone 15 Pro for three months across 8 countries, and it's completely changed my workflow. The 48MP camera captures incredible detail that I can crop and edit professionally. The titanium build has survived drops, sand, and extreme weather without a scratch. The battery life easily handles full days of shooting, and USB-C means I can charge with the same cable as my laptop and camera gear.`,
      rating: 5,
      usageTime: "3 months",
      satisfaction: "Excellent",
      keyBenefits: ["Professional Photography", "Durability", "Travel-Friendly"],
      setupImage: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
      verified: true
    },
    {
      user: {
        name: "Jordan Park",
        profession: "Mobile Game Developer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
      },
      title: "Console Gaming Performance in Mobile",
      story: `As someone who develops mobile games, I need to test on the most powerful hardware available. The A17 Pro chip with ray tracing has opened up possibilities I never thought were feasible on mobile. Games run at console-quality settings, and the thermal management keeps performance consistent even during extended gaming sessions. The 120Hz display makes everything incredibly smooth.`,
      rating: 5,
      usageTime: "4 months",
      satisfaction: "Outstanding",
      keyBenefits: ["Gaming Performance", "Ray Tracing", "Thermal Management"],
      setupImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
      verified: true
    }
  ];

  const recommendations = [
    {
      name: "Samsung Galaxy S24 Ultra",
      category: "Smartphones",
      description: "Premium Android flagship with S Pen and advanced AI features",
      price: 1199,
      originalPrice: 1299,
      discount: 8,
      rating: 4.6,
      reviewCount: 1834,
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
      isNew: false,
      recommendationReason: "Similar premium build quality with different ecosystem approach"
    },
    {
      name: "iPad Pro 12.9-inch",
      category: "Tablets",
      description: "Ultimate creative powerhouse with M2 chip and Liquid Retina XDR display",
      price: 1099,
      originalPrice: null,
      discount: null,
      rating: 4.8,
      reviewCount: 967,
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
      isNew: false,
      recommendationReason: "Perfect companion for iPhone users seeking larger screen productivity"
    },
    {
      name: "MacBook Air M3",
      category: "Laptops",
      description: "Incredibly thin and light laptop with all-day battery life",
      price: 1099,
      originalPrice: null,
      discount: null,
      rating: 4.9,
      reviewCount: 2156,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
      isNew: true,
      recommendationReason: "Seamless ecosystem integration with your iPhone for ultimate productivity"
    },
    {
      name: "Apple Watch Ultra 2",
      category: "Wearables",
      description: "Most rugged and capable Apple Watch for extreme adventures",
      price: 799,
      originalPrice: null,
      discount: null,
      rating: 4.7,
      reviewCount: 1423,
      image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop",
      isNew: false,
      recommendationReason: "Perfect health and fitness companion that integrates seamlessly with iPhone"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Product Overview Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <ProductGallery product={product} />
            <ProductInfo product={product} />
          </div>

          {/* Product Details Tabs */}
          <ProductTabs product={product} />

          {/* Expert Review */}
          <ExpertTake expertReview={expertReview} />

          {/* Real User Stories */}
          <RealUserStories userStories={userStories} />

          {/* Smart Recommendations */}
          <SmartRecommendations recommendations={recommendations} />
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;