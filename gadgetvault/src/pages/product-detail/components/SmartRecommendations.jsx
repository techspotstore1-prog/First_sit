import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SmartRecommendations = ({ recommendations }) => {
  return (
    <div className="mt-16 bg-surface rounded-xl p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Sparkles" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Smart Recommendations</h2>
          <p className="text-sm text-muted-foreground">Curated based on your browsing and similar users</p>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations?.map((product, index) => (
          <div key={index} className="bg-background rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 group">
            {/* Product Image */}
            <div className="aspect-square bg-surface overflow-hidden relative">
              <Image
                src={product?.image}
                alt={product?.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Quick Actions */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <Icon name="Heart" size={16} />
                </Button>
              </div>

              {/* Badges */}
              <div className="absolute top-3 left-3 space-y-2">
                {product?.isNew && (
                  <span className="bg-accent text-white text-xs font-medium px-2 py-1 rounded-full">
                    New
                  </span>
                )}
                {product?.discount && (
                  <span className="bg-destructive text-white text-xs font-medium px-2 py-1 rounded-full">
                    -{product?.discount}%
                  </span>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <div className="mb-2">
                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                  {product?.category}
                </span>
              </div>
              
              <h3 className="font-medium text-foreground mb-1 line-clamp-2">
                {product?.name}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {product?.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={12}
                      className={i < Math.floor(product?.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  ({product?.reviewCount})
                </span>
              </div>

              {/* Pricing */}
              <div className="flex items-center space-x-2 mb-4">
                <span className="font-semibold text-foreground">
                  ${product?.price?.toLocaleString()}
                </span>
                {product?.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product?.originalPrice?.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Recommendation Reason */}
              <div className="bg-surface rounded-lg p-3 mb-4">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-foreground mb-1">Why we recommend this:</p>
                    <p className="text-xs text-muted-foreground">{product?.recommendationReason}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <Button
                  variant="outline"
                  fullWidth
                  size="sm"
                  iconName="Eye"
                  iconPosition="left"
                >
                  Quick View
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  size="sm"
                  iconName="ShoppingCart"
                  iconPosition="left"
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View All Recommendations */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          iconName="ArrowRight"
          iconPosition="right"
        >
          View All Recommendations
        </Button>
      </div>
    </div>
  );
};

export default SmartRecommendations;