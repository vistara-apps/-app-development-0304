import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';
import ActionButton from './ActionButton';
import InputSlider from './InputSlider';

const SimulationModal = ({ goals, onClose }) => {
  const [simulation, setSimulation] = useState({
    additionalMonthly: 100,
    timeframe: 12,
  });

  const calculateProjection = () => {
    return goals.map(goal => {
      const currentProgress = goal.currentAmount;
      const additionalSavings = simulation.additionalMonthly * simulation.timeframe;
      const projectedAmount = currentProgress + additionalSavings;
      const projectedProgress = (projectedAmount / goal.targetAmount) * 100;
      
      return {
        ...goal,
        projectedAmount,
        projectedProgress: Math.min(projectedProgress, 100),
        monthsToComplete: Math.ceil((goal.targetAmount - currentProgress) / simulation.additionalMonthly),
      };
    });
  };

  const projections = calculateProjection();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-lg animate-fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Savings Simulation</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Additional Monthly Savings</label>
            <InputSlider
              value={simulation.additionalMonthly}
              onChange={(value) => setSimulation({ ...simulation, additionalMonthly: value })}
              min={25}
              max={1000}
              step={25}
              formatValue={(value) => `$${value}`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Projection Timeframe</label>
            <InputSlider
              value={simulation.timeframe}
              onChange={(value) => setSimulation({ ...simulation, timeframe: value })}
              min={3}
              max={60}
              step={3}
              formatValue={(value) => `${value} months`}
            />
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Projected Results</h3>
            <div className="space-y-4">
              {projections.map((projection) => (
                <div key={projection.goalId} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{projection.name}</h4>
                    <span className="text-sm text-gray-600">
                      {projection.monthsToComplete} months to complete
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Current</div>
                      <div className="font-semibold">${projection.currentAmount.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Projected</div>
                      <div className="font-semibold text-primary">
                        ${projection.projectedAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all duration-500"
                        style={{ width: `${projection.projectedProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>{Math.round(projection.projectedProgress)}% complete</span>
                      <span>${projection.targetAmount.toLocaleString()} target</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ActionButton
            variant="primary"
            onClick={onClose}
            className="w-full"
          >
            Close Simulation
          </ActionButton>
        </div>
      </div>
    </div>
  );
};

export default SimulationModal;