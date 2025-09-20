import React, { useState } from 'react';
import { Plus, TrendingUp, Target } from 'lucide-react';
import { useSavings } from '../context/SavingsContext';
import GoalCard from './GoalCard';
import SavingsJar from './SavingsJar';
import ActionButton from './ActionButton';
import ProgressRing from './ProgressRing';
import NotificationBanner from './NotificationBanner';
import GoalModal from './GoalModal';
import SimulationModal from './SimulationModal';

const Dashboard = () => {
  const { goals, totalSavings } = useSavings();
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);

  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSavings / totalTarget) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Overall Progress */}
      <div className="text-center">
        <ProgressRing progress={overallProgress} size={120} strokeWidth={8} />
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Total Savings Progress</h3>
          <p className="text-2xl font-bold text-primary">${totalSavings.toLocaleString()}</p>
          <p className="text-sm text-gray-600">of ${totalTarget.toLocaleString()} total goals</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <ActionButton
          variant="primary"
          onClick={() => setShowGoalModal(true)}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Goal
        </ActionButton>
        <ActionButton
          variant="secondary"
          onClick={() => setShowSimulation(true)}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <TrendingUp className="w-4 h-4" />
          Simulate
        </ActionButton>
      </div>

      {/* Savings Jars */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          Your Savings Jars
        </h3>
        
        {goals.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Target className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No goals yet</h3>
            <p className="text-gray-600 mb-4">Create your first savings goal to get started</p>
            <ActionButton variant="primary" onClick={() => setShowGoalModal(true)}>
              Create Your First Goal
            </ActionButton>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {goals.map((goal) => (
              <SavingsJar
                key={goal.goalId}
                goal={goal}
                onClick={() => setSelectedGoal(goal)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Goal Details */}
      {goals.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Goal Details</h3>
          <div className="space-y-4">
            {goals.map((goal) => (
              <GoalCard key={goal.goalId} goal={goal} />
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      {showGoalModal && (
        <GoalModal
          onClose={() => setShowGoalModal(false)}
          onGoalCreated={() => setShowGoalModal(false)}
        />
      )}

      {showSimulation && (
        <SimulationModal
          goals={goals}
          onClose={() => setShowSimulation(false)}
        />
      )}

      {/* Micro-savings notification */}
      <NotificationBanner
        variant="info"
        title="Round-up Savings Available"
        message="You have $12.43 in round-ups ready to allocate to your goals."
      />
    </div>
  );
};

export default Dashboard;