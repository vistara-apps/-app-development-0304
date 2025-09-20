import React, { useState } from 'react';
import { X } from 'lucide-react';
import ActionButton from './ActionButton';
import InputSlider from './InputSlider';
import { useSavings } from '../context/SavingsContext';

const GoalModal = ({ onClose, onGoalCreated }) => {
  const [goal, setGoal] = useState({
    name: '',
    targetAmount: 5000,
    timeHorizon: 12,
    visualIdentifier: 'vacation',
  });

  const { addGoal, calculateRiskScore, generateAllocation } = useSavings();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const riskScore = calculateRiskScore(goal.timeHorizon, goal.targetAmount, 5000);
    const allocation = generateAllocation(riskScore);

    addGoal({
      ...goal,
      riskScore,
      suggestedAllocation: allocation,
    });

    onGoalCreated();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Create New Goal</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Goal Name</label>
            <input
              type="text"
              value={goal.name}
              onChange={(e) => setGoal({ ...goal, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Emergency Fund, New Car"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Target Amount</label>
            <InputSlider
              value={goal.targetAmount}
              onChange={(value) => setGoal({ ...goal, targetAmount: value })}
              min={500}
              max={100000}
              step={500}
              formatValue={(value) => `$${value.toLocaleString()}`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Time Horizon (months)</label>
            <InputSlider
              value={goal.timeHorizon}
              onChange={(value) => setGoal({ ...goal, timeHorizon: value })}
              min={3}
              max={120}
              step={3}
              formatValue={(value) => `${value} months`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Choose a Jar Style</label>
            <div className="grid grid-cols-3 gap-3">
              {['vacation', 'house', 'car', 'emergency', 'investment', 'education'].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setGoal({ ...goal, visualIdentifier: style })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    goal.visualIdentifier === style
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-8 h-8 mx-auto rounded jar-gradient jar-${style}`}></div>
                  <span className="text-xs capitalize mt-1 block">{style}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <ActionButton
              type="button"
              variant="secondary"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </ActionButton>
            <ActionButton
              type="submit"
              variant="primary"
              className="flex-1"
            >
              Create Goal
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GoalModal;