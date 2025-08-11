import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "Smartphones", href: "/product-detail" },
        { name: "Laptops", href: "/product-detail" },
        { name: "Tablets", href: "/product-detail" },
        { name: "Audio", href: "/product-detail" },
        { name: "Wearables", href: "/product-detail" },
        { name: "Accessories", href: "/product-detail" }
      ]
    },
    {
      title: "Collections",
      links: [
        { name: "Creative Professional", href: "/product-detail" },
        { name: "Smart Home", href: "/product-detail" },
        { name: "Mobile Productivity", href: "/product-detail" },
        { name: "Gaming Excellence", href: "/product-detail" },
        { name: "New Arrivals", href: "/product-detail" },
        { name: "Best Sellers", href: "/product-detail" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/homepage" },
        { name: "Contact Us", href: "/homepage" },
        { name: "Shipping Info", href: "/homepage" },
        { name: "Returns", href: "/homepage" },
        { name: "Warranty", href: "/homepage" },
        { name: "Track Order", href: "/homepage" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/homepage" },
        { name: "Careers", href: "/homepage" },
        { name: "Press", href: "/homepage" },
        { name: "Blog", href: "/homepage" },
        { name: "Partnerships", href: "/homepage" },
        { name: "Sustainability", href: "/homepage" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: "Twitter", href: "#" },
    { name: "Instagram", icon: "Instagram", href: "#" },
    { name: "Facebook", icon: "Facebook", href: "#" },
    { name: "YouTube", icon: "Youtube", href: "#" },
    { name: "LinkedIn", icon: "Linkedin", href: "#" }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                Stay in the Loop
              </h3>
              <p className="text-white/70 text-lg">
                Get exclusive access to new products, expert reviews, and special offers. Join our community of tech enthusiasts.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                <Button
                  variant="default"
                  className="bg-primary hover:bg-primary/90"
                >
                  <Icon name="Mail" size={16} className="mr-2" />
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-white/50">
                By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/homepage" className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight">
                  GadgetVault
                </span>
                <span className="text-sm text-white/70 font-medium -mt-1">
                  Curated Technology
                </span>
              </div>
            </Link>
            <p className="text-white/70 mb-6 max-w-sm">
              Premium gadgets that transcend traditional retail. We curate technology experiences that enhance and elevate your digital lifestyle.
            </p>
            <div className="flex space-x-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-200"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections?.map((section) => (
            <div key={section?.title} className="col-span-1">
              <h4 className="font-semibold text-white mb-4">
                {section?.title}
              </h4>
              <ul className="space-y-3">
                {section?.links?.map((link) => (
                  <li key={link?.name}>
                    <Link
                      to={link?.href}
                      className="text-white/70 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Contact Info */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-white">Visit Our Store</div>
                <div className="text-sm text-white/70">123 Tech Street, San Francisco, CA 94105</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Icon name="Phone" size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-white">Call Us</div>
                <div className="text-sm text-white/70">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Icon name="Mail" size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-white">Email Support</div>
                <div className="text-sm text-white/70">hello@gadgetvault.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-white/70">
              © {currentYear} GadgetVault. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center space-x-6">
              <Link
                to="/homepage"
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                to="/homepage"
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link
                to="/homepage"
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </Link>
              <Link
                to="/homepage"
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;