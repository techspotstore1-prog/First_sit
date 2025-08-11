import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RealUserStories = ({ userStories }) => {
  return (
    <div className="mt-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Real User Stories</h2>
        <p className="text-muted-foreground">
          See how real customers are using this product in their daily lives
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {userStories?.map((story, index) => (
          <div key={index} className="bg-surface rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* User Setup Image */}
            <div className="aspect-video bg-background overflow-hidden">
              <Image
                src={story?.setupImage}
                alt={`${story?.user?.name}'s setup`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-6">
              {/* User Info */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Image
                    src={story?.user?.avatar}
                    alt={story?.user?.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{story?.user?.name}</h3>
                  <p className="text-sm text-muted-foreground">{story?.user?.profession}</p>
                </div>
                <div className="ml-auto flex items-center space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={14}
                      className={i < story?.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
              </div>

              {/* Story Content */}
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">{story?.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {story?.story}
                </p>

                {/* Usage Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{story?.usageTime}</div>
                    <div className="text-xs text-muted-foreground">Usage Time</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{story?.satisfaction}</div>
                    <div className="text-xs text-muted-foreground">Satisfaction</div>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2">
                  <h5 className="text-sm font-medium text-foreground">Key Benefits:</h5>
                  <div className="flex flex-wrap gap-2">
                    {story?.keyBenefits?.map((benefit, benefitIndex) => (
                      <span
                        key={benefitIndex}
                        className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verification Badge */}
                {story?.verified && (
                  <div className="flex items-center space-x-2 pt-2">
                    <Icon name="CheckCircle" size={16} className="text-accent" />
                    <span className="text-sm text-accent">Verified Purchase</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View More Stories */}
      <div className="text-center mt-8">
        <button className="text-primary hover:underline font-medium">
          View More User Stories →
        </button>
      </div>
    </div>
  );
};

export default RealUserStories;