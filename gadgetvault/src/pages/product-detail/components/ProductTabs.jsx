import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'specs', label: 'Specifications', icon: 'Settings' },
    { id: 'reviews', label: 'Reviews', icon: 'Star' },
    { id: 'compatibility', label: 'Compatibility', icon: 'Puzzle' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Why This Matters */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Why This Matters</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {product?.whyItMatters}
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {product?.keyFeatures?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name={feature?.icon} size={16} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{feature?.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Perfect Pairings */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Perfect Pairings</h3>
              <p className="text-muted-foreground mb-6">
                Complete your setup with these expertly curated accessories and complementary devices.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {product?.perfectPairings?.map((pairing, index) => (
                  <div key={index} className="bg-surface rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="aspect-square bg-background rounded-lg mb-3 overflow-hidden">
                      <img
                        src={pairing?.image}
                        alt={pairing?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-medium text-foreground mb-1">{pairing?.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{pairing?.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">${pairing?.price}</span>
                      <button className="text-sm text-primary hover:underline">Add to bundle</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'specs':
        return (
          <div className="space-y-6">
            {Object.entries(product?.specifications)?.map(([category, specs]) => (
              <div key={category}>
                <h3 className="text-lg font-semibold text-foreground mb-4 capitalize">
                  {category?.replace(/([A-Z])/g, ' $1')?.trim()}
                </h3>
                <div className="bg-surface rounded-xl overflow-hidden">
                  {Object.entries(specs)?.map(([key, value], index) => (
                    <div
                      key={key}
                      className={`flex justify-between items-center px-6 py-4 ${
                        index % 2 === 0 ? 'bg-background/50' : ''
                      }`}
                    >
                      <span className="text-muted-foreground capitalize">
                        {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                      </span>
                      <span className="font-medium text-foreground text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'reviews':
        return (
          <div className="space-y-6">
            {/* Review Summary */}
            <div className="bg-surface rounded-xl p-6">
              <div className="flex items-center space-x-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground">{product?.rating}</div>
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={16}
                        className={i < Math.floor(product?.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">{product?.reviewCount} reviews</div>
                </div>
                
                <div className="flex-1">
                  {[5, 4, 3, 2, 1]?.map((stars) => {
                    const percentage = (product?.ratingBreakdown?.[stars] / product?.reviewCount) * 100;
                    return (
                      <div key={stars} className="flex items-center space-x-3 mb-2">
                        <span className="text-sm text-muted-foreground w-8">{stars}★</span>
                        <div className="flex-1 bg-border rounded-full h-2">
                          <div
                            className="bg-yellow-400 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-12">
                          {product?.ratingBreakdown?.[stars]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            {/* Individual Reviews */}
            <div className="space-y-6">
              {product?.reviews?.map((review, index) => (
                <div key={index} className="bg-surface rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold text-primary">
                        {review?.author?.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-medium text-foreground">{review?.author}</span>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)]?.map((_, i) => (
                            <Icon
                              key={i}
                              name="Star"
                              size={14}
                              className={i < review?.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">{review?.date}</span>
                      </div>
                      <p className="text-muted-foreground mb-3">{review?.content}</p>
                      {review?.verified && (
                        <div className="flex items-center space-x-2">
                          <Icon name="CheckCircle" size={16} className="text-accent" />
                          <span className="text-sm text-accent">Verified Purchase</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'compatibility':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">System Requirements</h3>
              <div className="bg-surface rounded-xl p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {Object.entries(product?.compatibility?.systemRequirements)?.map(([system, requirements]) => (
                    <div key={system}>
                      <h4 className="font-medium text-foreground mb-3 capitalize">{system}</h4>
                      <ul className="space-y-2">
                        {requirements?.map((req, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Compatible Devices</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {product?.compatibility?.devices?.map((device, index) => (
                  <div key={index} className="bg-surface rounded-xl p-4 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Icon name={device?.icon} size={24} className="text-primary" />
                    </div>
                    <h4 className="font-medium text-foreground mb-1">{device?.name}</h4>
                    <p className="text-sm text-muted-foreground">{device?.compatibility}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mt-12">
      {/* Tab Navigation */}
      <div className="border-b border-border mb-8">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-1 py-4 border-b-2 transition-colors duration-200 whitespace-nowrap ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="font-medium">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content */}
      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProductTabs;