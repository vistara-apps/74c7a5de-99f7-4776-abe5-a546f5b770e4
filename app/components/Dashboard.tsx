'use client';

import { MetricCard } from './MetricCard';
import { Card } from './Card';
import { ProgressCircle } from './ProgressCircle';
import { TrendingUp, Users, Gift, Coins, Target, Zap } from 'lucide-react';
import { DashboardMetrics } from '../types';

interface DashboardProps {
  metrics: DashboardMetrics;
}

export function Dashboard({ metrics }: DashboardProps) {
  const yieldProgress = metrics.totalStaked > 0 
    ? Math.min((metrics.totalYieldGenerated / metrics.totalStaked) * 100, 100)
    : 0;

  const engagementRate = metrics.totalLikesReceived > 0 
    ? (metrics.totalRewardsDistributed / metrics.totalLikesReceived) * 100
    : 0;

  return (
    <div className="space-y-lg">
      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <MetricCard
          label="Total Staked"
          value={metrics.totalStaked.toFixed(2)}
          prefix="$"
          icon={Coins}
          change={{ value: 12.5, type: 'increase' }}
          description="Assets earning yield"
        />
        
        <MetricCard
          label="Yield Generated"
          value={metrics.totalYieldGenerated.toFixed(4)}
          prefix="$"
          icon={TrendingUp}
          change={{ value: 8.3, type: 'increase' }}
          description="Total earnings from DeFi"
        />
        
        <MetricCard
          label="Rewards Distributed"
          value={metrics.totalRewardsDistributed.toFixed(4)}
          prefix="$"
          icon={Gift}
          change={{ value: 23.1, type: 'increase' }}
          description="Tips sent to followers"
        />
        
        <MetricCard
          label="Total Likes"
          value={metrics.totalLikesReceived.toLocaleString()}
          icon={Users}
          change={{ value: 15.7, type: 'increase' }}
          description="Engagement received"
        />
      </div>

      {/* Progress and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Yield Progress */}
        <Card>
          <h3 className="text-heading font-semibold text-text-primary mb-lg">
            Yield Performance
          </h3>
          
          <div className="flex items-center justify-center mb-lg">
            <ProgressCircle value={yieldProgress} size={140}>
              <div className="text-center">
                <div className="text-heading font-bold text-text-primary">
                  {yieldProgress.toFixed(1)}%
                </div>
                <div className="text-caption text-text-secondary">
                  Annual Yield
                </div>
              </div>
            </ProgressCircle>
          </div>
          
          <div className="grid grid-cols-2 gap-lg">
            <div className="text-center">
              <div className="text-body font-semibold text-text-primary">
                {metrics.avgLikesPerPost.toFixed(1)}
              </div>
              <div className="text-caption text-text-secondary">
                Avg Likes/Post
              </div>
            </div>
            <div className="text-center">
              <div className="text-body font-semibold text-text-primary">
                {metrics.activeStakers}
              </div>
              <div className="text-caption text-text-secondary">
                Active Stakers
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-heading font-semibold text-text-primary mb-lg">
            Quick Actions
          </h3>
          
          <div className="space-y-md">
            <div className="flex items-center p-md bg-bg rounded-md hover:bg-surface transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-md">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-body font-medium text-text-primary">
                  Stake More Assets
                </div>
                <div className="text-caption text-text-secondary">
                  Increase your reward pool capacity
                </div>
              </div>
            </div>
            
            <div className="flex items-center p-md bg-bg rounded-md hover:bg-surface transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center mr-md">
                <Target className="w-5 h-5 text-bg" />
              </div>
              <div className="flex-1">
                <div className="text-body font-medium text-text-primary">
                  Adjust Tip Settings
                </div>
                <div className="text-caption text-text-secondary">
                  Optimize your reward distribution
                </div>
              </div>
            </div>
            
            <div className="flex items-center p-md bg-bg rounded-md hover:bg-surface transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-md">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-body font-medium text-text-primary">
                  Boost Engagement
                </div>
                <div className="text-caption text-text-secondary">
                  Create content that drives likes
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity Summary */}
      <Card>
        <h3 className="text-heading font-semibold text-text-primary mb-lg">
          Recent Activity
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="text-center p-lg bg-bg rounded-md">
            <div className="text-heading font-bold text-accent mb-sm">
              ${(metrics.totalYieldGenerated * 0.3).toFixed(4)}
            </div>
            <div className="text-body text-text-primary mb-sm">
              Last 7 Days Yield
            </div>
            <div className="text-caption text-text-secondary">
              +15.2% from previous week
            </div>
          </div>
          
          <div className="text-center p-lg bg-bg rounded-md">
            <div className="text-heading font-bold text-primary mb-sm">
              {Math.floor(metrics.totalLikesReceived * 0.2)}
            </div>
            <div className="text-body text-text-primary mb-sm">
              Recent Likes
            </div>
            <div className="text-caption text-text-secondary">
              +23.8% engagement increase
            </div>
          </div>
          
          <div className="text-center p-lg bg-bg rounded-md">
            <div className="text-heading font-bold text-green-500 mb-sm">
              ${(metrics.totalRewardsDistributed * 0.25).toFixed(4)}
            </div>
            <div className="text-body text-text-primary mb-sm">
              Tips This Week
            </div>
            <div className="text-caption text-text-secondary">
              {Math.floor(metrics.totalLikesReceived * 0.2)} recipients
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
