import React from 'react';

const SavingsJar = ({ goal, onClick, variant = 'default' }) => {
  const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
  const isComplete = progress >= 100;
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'empty':
        return 'opacity-50';
      case 'full':
        return 'ring-2 ring-primary';
      default:
        return '';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer group transition-all duration-200 hover:scale-105 ${getVariantClasses()}`}
    >
      <div className="relative">
        {/* Jar Container */}
        <div className={`jar-gradient jar-${goal.visualIdentifier} rounded-lg p-4 h-32 flex flex-col justify-between shadow-card`}>
          {/* Progress Fill */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-white/30 rounded-b-lg transition-all duration-500"
            style={{ height: `${Math.min(progress, 100)}%` }}
          />
          
          {/* Content */}
          <div className="relative z-10">
            <div className="text-white text-xs font-medium opacity-90">
              {goal.name}
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="text-white text-lg font-bold">
              ${goal.currentAmount.toLocaleString()}
            </div>
            <div className="text-white/80 text-xs">
              of ${goal.targetAmount.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-2">
          <div className="bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary rounded-full h-2 transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-xs text-gray-600">{Math.round(progress)}%</span>
            {isComplete && <span className="text-xs text-primary font-medium">Complete!</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavingsJar;