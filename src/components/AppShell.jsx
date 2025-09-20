import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-xl mx-auto px-4 py-6">
        <div className="glass-effect rounded-lg p-6 shadow-card">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;