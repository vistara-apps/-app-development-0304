import React from 'react';
import { TrendingUp, DollarSign, Calendar, PieChart } from 'lucide-react';
import ProgressRing from './ProgressRing';
import ActionButton from './ActionButton';
import { useSavings } from '../context/SavingsContext';

const GoalCard = ({ goal, variant = 'default' }) => {
  const { addTransaction } = useSavings();
  const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
  const monthsToGoal = Math.ceil((goal.targetAmount - goal.currentAmount) / 250); // Assuming $250/month

  const handleQuickAdd = (amount) => {
    addTransaction(goal.goalId, amount, 'deposit');
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'active':
        return 'ring-2 ring-primary bg-primary/5';
      case 'completed':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-surface';
    }
  };

  return (
    <div className={`p-4 rounded-lg border shadow-card transition-all ${getVariantClasses()}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="font-semibold text-lg">{goal.name}</h4>
          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {monthsToGoal} months
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Risk: {goal.riskScore}/10
            </span>
          </div>
        </div>
        <ProgressRing progress={progress} size={60} strokeWidth={4} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-2xl font-bold text-primary">
            ${goal.currentAmount.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Current</div>
        </div>
        <div>
          <div className="text-2xl font-bold">
            ${goal.targetAmount.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Target</div>
        </div>
      </div>

      {/* Risk Assessment & Allocation */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <PieChart className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium">Suggested Allocation</span>
        </div>
        <div className="flex gap-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>Cash {goal.suggestedAllocation?.cash}%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Bonds {goal.suggestedAllocation?.bonds}%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span>Stocks {goal.suggestedAllocation?.stocks}%</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        {[25, 50, 100].map((amount) => (
          <ActionButton
            key={amount}
            variant="secondary"
            onClick={() => handleQuickAdd(amount)}
            className="flex-1 text-sm"
          >
            +${amount}
          </ActionButton>
        ))}
      </div>
    </div>
  );
};

export default GoalCard;