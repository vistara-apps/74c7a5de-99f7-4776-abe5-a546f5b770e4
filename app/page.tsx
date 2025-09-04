'use client';

import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { StakingInterface } from './components/StakingInterface';
import { RewardsTracker } from './components/RewardsTracker';
import { useYieldTip } from './hooks/useYieldTip';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const {
    creator,
    stakedAssets,
    posts,
    tipTransactions,
    metrics,
    isLoading,
    stakeAssets,
    updateRewardSettings,
  } = useYieldTip();

  const renderContent = () => {
    switch (activeTab) {
      case 'stake':
        return (
          <StakingInterface
            stakedAssets={stakedAssets}
            totalYield={metrics.totalYieldGenerated}
            onStake={stakeAssets}
            onUpdateSettings={updateRewardSettings}
          />
        );
      case 'rewards':
        return (
          <RewardsTracker
            tipTransactions={tipTransactions}
            posts={posts}
            totalRewardsDistributed={metrics.totalRewardsDistributed}
            totalLikesReceived={metrics.totalLikesReceived}
          />
        );
      default:
        return <Dashboard metrics={metrics} />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}
