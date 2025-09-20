import React, { useState } from 'react';
import { User, Target, DollarSign } from 'lucide-react';
import ActionButton from './ActionButton';
import InputSlider from './InputSlider';
import { useSavings } from '../context/SavingsContext';

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: '',
    monthlyIncome: 5000,
  });
  const [firstGoal, setFirstGoal] = useState({
    name: '',
    targetAmount: 5000,
    timeHorizon: 12,
    visualIdentifier: 'vacation',
  });

  const { addGoal, calculateRiskScore, generateAllocation } = useSavings();

  const handleCreateGoal = () => {
    const riskScore = calculateRiskScore(
      firstGoal.timeHorizon,
      firstGoal.targetAmount,
      profile.monthlyIncome
    );
    const allocation = generateAllocation(riskScore);

    addGoal({
      ...firstGoal,
      riskScore,
      suggestedAllocation: allocation,
    });

    onComplete();
  };

  if (step === 1) {
    return (
      <div className="animate-fade-in">
        <div className="text-center mb-8">
          <User className="w-16 h-16 mx-auto mb-4 text-accent" />
          <h2 className="text-2xl font-semibold mb-2">Welcome to Jarvy!</h2>
          <p className="text-gray-600">Let's set up your savings profile</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">What's your name?</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Monthly Income</label>
            <InputSlider
              value={profile.monthlyIncome}
              onChange={(value) => setProfile({ ...profile, monthlyIncome: value })}
              min={1000}
              max={20000}
              step={500}
              formatValue={(value) => `$${value.toLocaleString()}`}
            />
          </div>

          <ActionButton
            variant="primary"
            onClick={() => setStep(2)}
            disabled={!profile.name}
            className="w-full"
          >
            Continue
          </ActionButton>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="animate-fade-in">
        <div className="text-center mb-8">
          <Target className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h2 className="text-2xl font-semibold mb-2">Create Your First Goal</h2>
          <p className="text-gray-600">What are you saving for?</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Goal Name</label>
            <input
              type="text"
              value={firstGoal.name}
              onChange={(e) => setFirstGoal({ ...firstGoal, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Vacation Fund, Down Payment"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Target Amount</label>
            <InputSlider
              value={firstGoal.targetAmount}
              onChange={(value) => setFirstGoal({ ...firstGoal, targetAmount: value })}
              min={500}
              max={100000}
              step={500}
              formatValue={(value) => `$${value.toLocaleString()}`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Time Horizon (months)</label>
            <InputSlider
              value={firstGoal.timeHorizon}
              onChange={(value) => setFirstGoal({ ...firstGoal, timeHorizon: value })}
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
                  onClick={() => setFirstGoal({ ...firstGoal, visualIdentifier: style })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    firstGoal.visualIdentifier === style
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
              variant="secondary"
              onClick={() => setStep(1)}
              className="flex-1"
            >
              Back
            </ActionButton>
            <ActionButton
              variant="primary"
              onClick={handleCreateGoal}
              disabled={!firstGoal.name}
              className="flex-1"
            >
              Create Goal
            </ActionButton>
          </div>
        </div>
      </div>
    );
  }
};

export default OnboardingFlow;