'use client';

import { ReactNode } from 'react';
import { Wallet, TrendingUp, Gift, BarChart3 } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

interface AppShellProps {
  children: ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function AppShell({ children, activeTab = 'dashboard', onTabChange }: AppShellProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'stake', label: 'Stake Assets', icon: TrendingUp },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface sticky top-0 bg-bg/80 backdrop-blur-sm z-50">
        <div className="px-6 w-full max-w-6xl mx-auto">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-bg" />
              </div>
              <h1 className="text-heading font-bold text-text-primary">YieldTip</h1>
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-surface">
        <div className="px-6 w-full max-w-6xl mx-auto">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange?.(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-colors duration-base ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-surface'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-body font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-6 w-full max-w-6xl mx-auto py-xl">
        {children}
      </main>
    </div>
  );
}
