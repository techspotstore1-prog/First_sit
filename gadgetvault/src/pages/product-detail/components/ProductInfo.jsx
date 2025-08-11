import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ProductInfo = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0]);
  const [selectedWarranty, setSelectedWarranty] = useState('standard');
  const [quantity, setQuantity] = useState(1);

  const warrantyOptions = [
    { value: 'standard', label: 'Standard Warranty (1 Year)', description: 'Included' },
    { value: 'extended', label: 'Extended Warranty (3 Years)', description: '+$199' },
    { value: 'premium', label: 'Premium Care (3 Years)', description: '+$299' }
  ];

  const variantOptions = product?.variants?.map(variant => ({
    value: variant?.id,
    label: `${variant?.storage} - ${variant?.color}`,
    description: `$${variant?.price?.toLocaleString()}`
  }));

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="space-y-8">
      {/* Product Header */}
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            {product?.category}
          </span>
          {product?.isNew && (
            <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
              New Release
            </span>
          )}
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {product?.name}
        </h1>
        
        <p className="text-lg text-muted-foreground mb-4">
          {product?.tagline}
        </p>

        {/* Rating & Reviews */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex items-center space-x-1">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                className={i < Math.floor(product?.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
              />
            ))}
            <span className="text-sm font-medium ml-2">{product?.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({product?.reviewCount} reviews)
          </span>
          <button className="text-sm text-primary hover:underline">
            Read reviews
          </button>
        </div>
      </div>
      {/* Pricing */}
      <div className="bg-surface rounded-xl p-6">
        <div className="flex items-baseline space-x-3 mb-2">
          <span className="text-3xl font-bold text-foreground">
            ${selectedVariant?.price?.toLocaleString()}
          </span>
          {selectedVariant?.originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ${selectedVariant?.originalPrice?.toLocaleString()}
            </span>
          )}
          {selectedVariant?.discount && (
            <span className="text-sm font-medium text-accent bg-accent/10 px-2 py-1 rounded">
              Save ${selectedVariant?.discount}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Truck" size={16} />
          <span>Free shipping on orders over $99</span>
        </div>
      </div>
      {/* Configuration Options */}
      <div className="space-y-6">
        {/* Variant Selection */}
        <div>
          <Select
            label="Configuration"
            options={variantOptions}
            value={selectedVariant?.id}
            onChange={(value) => {
              const variant = product?.variants?.find(v => v?.id === value);
              setSelectedVariant(variant);
            }}
          />
        </div>

        {/* Warranty Selection */}
        <div>
          <Select
            label="Warranty & Support"
            description="Protect your investment with extended coverage"
            options={warrantyOptions}
            value={selectedWarranty}
            onChange={setSelectedWarranty}
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
            >
              <Icon name="Minus" size={16} />
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= 10}
            >
              <Icon name="Plus" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Purchase Actions */}
      <div className="space-y-3">
        <Button
          variant="default"
          fullWidth
          size="lg"
          iconName="ShoppingCart"
          iconPosition="left"
        >
          Add to Cart - ${(selectedVariant?.price * quantity)?.toLocaleString()}
        </Button>
        
        <Button
          variant="outline"
          fullWidth
          size="lg"
          iconName="Zap"
          iconPosition="left"
        >
          Buy Now with Express Checkout
        </Button>
      </div>
      {/* Trust Signals */}
      <div className="bg-surface rounded-xl p-6 space-y-4">
        <h3 className="font-semibold text-foreground mb-4">Why Choose GadgetVault?</h3>
        
        <div className="space-y-3">
          {[
            { icon: 'Shield', title: 'Authenticity Guaranteed', desc: '100% genuine products' },
            { icon: 'RotateCcw', title: '30-Day Returns', desc: 'Hassle-free returns' },
            { icon: 'Headphones', title: 'Expert Support', desc: '24/7 technical assistance' },
            { icon: 'Award', title: 'Premium Service', desc: 'White-glove delivery available' }
          ]?.map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name={item?.icon} size={16} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-foreground text-sm">{item?.title}</div>
                <div className="text-sm text-muted-foreground">{item?.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;