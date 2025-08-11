import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExpertTake = ({ expertReview }) => {
  return (
    <div className="bg-surface rounded-xl p-8 mt-12">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Award" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Expert Take</h2>
          <p className="text-sm text-muted-foreground">Professional review and technical analysis</p>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Expert Profile */}
        <div className="lg:col-span-1">
          <div className="bg-background rounded-xl p-6">
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image
                  src={expertReview?.expert?.avatar}
                  alt={expertReview?.expert?.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-foreground">{expertReview?.expert?.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{expertReview?.expert?.title}</p>
              <p className="text-xs text-muted-foreground">{expertReview?.expert?.experience}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Overall Score</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-lg text-foreground">{expertReview?.overallScore}</span>
                  <span className="text-sm text-muted-foreground">/10</span>
                </div>
              </div>

              {expertReview?.categoryScores?.map((category, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{category?.name}</span>
                    <span className="text-sm font-medium text-foreground">{category?.score}/10</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(category?.score / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expert Review Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Expert Summary</h3>
            <p className="text-muted-foreground leading-relaxed">
              {expertReview?.summary}
            </p>
          </div>

          {/* Pros and Cons */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                <Icon name="ThumbsUp" size={16} className="text-accent" />
                <span>What We Love</span>
              </h4>
              <ul className="space-y-2">
                {expertReview?.pros?.map((pro, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                <Icon name="AlertTriangle" size={16} className="text-warning" />
                <span>Consider This</span>
              </h4>
              <ul className="space-y-2">
                {expertReview?.cons?.map((con, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="Minus" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="bg-background rounded-xl p-6">
            <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span>Bottom Line</span>
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              {expertReview?.bottomLine}
            </p>
          </div>

          {/* Recommendation */}
          <div className={`rounded-xl p-6 ${
            expertReview?.recommendation === 'Highly Recommended' ?'bg-accent/10 border border-accent/20' 
              : expertReview?.recommendation === 'Recommended' ?'bg-primary/10 border border-primary/20' :'bg-warning/10 border border-warning/20'
          }`}>
            <div className="flex items-center space-x-3">
              <Icon 
                name={
                  expertReview?.recommendation === 'Highly Recommended' ? 'Award' :
                  expertReview?.recommendation === 'Recommended' ? 'ThumbsUp' : 'AlertCircle'
                } 
                size={20} 
                className={
                  expertReview?.recommendation === 'Highly Recommended' ? 'text-accent' :
                  expertReview?.recommendation === 'Recommended' ? 'text-primary' : 'text-warning'
                }
              />
              <div>
                <span className="font-semibold text-foreground">{expertReview?.recommendation}</span>
                <p className="text-sm text-muted-foreground mt-1">
                  {expertReview?.recommendationReason}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertTake;