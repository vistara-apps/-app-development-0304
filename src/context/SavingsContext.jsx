import React, { createContext, useContext, useReducer } from 'react';

const SavingsContext = createContext();

const initialState = {
  goals: [],
  transactions: [],
  totalSavings: 0,
  premiumStatus: false,
};

const savingsReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_GOAL':
      return {
        ...state,
        goals: [...state.goals, action.payload],
      };
    case 'UPDATE_GOAL':
      return {
        ...state,
        goals: state.goals.map(goal => 
          goal.goalId === action.payload.goalId 
            ? { ...goal, ...action.payload }
            : goal
        ),
      };
    case 'ADD_TRANSACTION':
      const newTransaction = action.payload;
      const updatedGoals = state.goals.map(goal => {
        if (goal.goalId === newTransaction.goalId) {
          return {
            ...goal,
            currentAmount: goal.currentAmount + newTransaction.amount
          };
        }
        return goal;
      });
      
      return {
        ...state,
        transactions: [...state.transactions, newTransaction],
        goals: updatedGoals,
        totalSavings: state.totalSavings + newTransaction.amount,
      };
    case 'SET_PREMIUM_STATUS':
      return {
        ...state,
        premiumStatus: action.payload,
      };
    default:
      return state;
  }
};

export const SavingsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(savingsReducer, initialState);

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      goalId: Date.now().toString(),
      currentAmount: 0,
      createdAt: new Date().toISOString(),
      status: 'active',
    };
    dispatch({ type: 'ADD_GOAL', payload: newGoal });
  };

  const addTransaction = (goalId, amount, type = 'deposit') => {
    const transaction = {
      transactionId: Date.now().toString(),
      goalId,
      amount,
      type,
      timestamp: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
  };

  const updateGoal = (goalId, updates) => {
    dispatch({ type: 'UPDATE_GOAL', payload: { goalId, ...updates } });
  };

  const calculateRiskScore = (timeHorizon, targetAmount, monthlyIncome) => {
    // Simple risk scoring algorithm
    const timeScore = timeHorizon > 36 ? 0.3 : timeHorizon > 12 ? 0.5 : 0.8;
    const amountScore = targetAmount / (monthlyIncome * 12) > 2 ? 0.7 : 0.3;
    return Math.min(10, Math.round((timeScore + amountScore) * 5));
  };

  const generateAllocation = (riskScore) => {
    if (riskScore <= 3) {
      return { cash: 80, bonds: 15, stocks: 5 };
    } else if (riskScore <= 6) {
      return { cash: 60, bonds: 25, stocks: 15 };
    } else {
      return { cash: 40, bonds: 30, stocks: 30 };
    }
  };

  return (
    <SavingsContext.Provider value={{
      ...state,
      addGoal,
      addTransaction,
      updateGoal,
      calculateRiskScore,
      generateAllocation,
    }}>
      {children}
    </SavingsContext.Provider>
  );
};

export const useSavings = () => {
  const context = useContext(SavingsContext);
  if (!context) {
    throw new Error('useSavings must be used within a SavingsProvider');
  }
  return context;
};