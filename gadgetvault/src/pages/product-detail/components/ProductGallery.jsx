import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductGallery = ({ product }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = [
    product?.mainImage,
    ...product?.galleryImages
  ];

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? images?.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === images?.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="sticky top-20 space-y-4">
      {/* Main Image Display */}
      <div className="relative bg-surface rounded-xl overflow-hidden group">
        <div className="aspect-square relative">
          <Image
            src={images?.[selectedImageIndex]}
            alt={`${product?.name} - View ${selectedImageIndex + 1}`}
            className={`w-full h-full object-cover transition-transform duration-300 cursor-zoom-in ${
              isZoomed ? 'scale-150' : 'scale-100'
            }`}
            onClick={() => setIsZoomed(!isZoomed)}
          />
          
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            onClick={handlePrevImage}
          >
            <Icon name="ChevronLeft" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            onClick={handleNextImage}
          >
            <Icon name="ChevronRight" size={20} />
          </Button>

          {/* Zoom Indicator */}
          <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="ZoomIn" size={16} />
              <span>Click to zoom</span>
            </div>
          </div>
        </div>
      </div>
      {/* Thumbnail Gallery */}
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {images?.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImageIndex(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              selectedImageIndex === index
                ? 'border-primary shadow-md'
                : 'border-border hover:border-muted-foreground'
            }`}
          >
            <Image
              src={image}
              alt={`${product?.name} thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
      {/* 360° View Button */}
      <Button
        variant="outline"
        fullWidth
        iconName="RotateCcw"
        iconPosition="left"
        className="mt-4"
      >
        360° Product View
      </Button>
      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <Button
          variant="outline"
          iconName="Heart"
          iconPosition="left"
          size="sm"
        >
          Wishlist
        </Button>
        <Button
          variant="outline"
          iconName="Share2"
          iconPosition="left"
          size="sm"
        >
          Share
        </Button>
      </div>
    </div>
  );
};

export default ProductGallery;