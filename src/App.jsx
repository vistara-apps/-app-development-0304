import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import OnboardingFlow from './components/OnboardingFlow';
import { SavingsProvider } from './context/SavingsContext';
import './App.css';

function App() {
  const { isConnected } = useAccount();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const handleOnboardingComplete = () => {
    setHasCompletedOnboarding(true);
  };

  return (
    <SavingsProvider>
      <AppShell>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-text-primary">Jarvy</h1>
            <p className="text-sm font-normal text-gray-600">Your visual savings co-pilot</p>
          </div>
          <ConnectButton />
        </div>
        
        {!isConnected ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">Connect Your Wallet</h2>
            <p className="text-gray-600 mb-8">Connect your wallet to start your savings journey</p>
            <ConnectButton />
          </div>
        ) : !hasCompletedOnboarding ? (
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        ) : (
          <Dashboard />
        )}
      </AppShell>
    </SavingsProvider>
  );
}

export default App;