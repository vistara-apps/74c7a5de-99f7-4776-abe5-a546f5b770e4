'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { StatDisplay } from './StatDisplay';
import { Gift, TrendingUp, Users, ExternalLink } from 'lucide-react';
import { TipTransaction, Post } from '../types';
import { format } from 'date-fns';

interface RewardsTrackerProps {
  tipTransactions: TipTransaction[];
  posts: Post[];
  totalRewardsDistributed: number;
  totalLikesReceived: number;
}

export function RewardsTracker({ 
  tipTransactions, 
  posts, 
  totalRewardsDistributed,
  totalLikesReceived 
}: RewardsTrackerProps) {
  const [activeTab, setActiveTab] = useState<'transactions' | 'posts'>('transactions');

  const avgRewardPerLike = totalLikesReceived > 0 
    ? totalRewardsDistributed / totalLikesReceived 
    : 0;

  const recentTransactions = tipTransactions
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  const recentPosts = posts
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-lg">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card>
          <StatDisplay
            label="Total Rewards Distributed"
            value={totalRewardsDistributed.toFixed(4)}
            prefix="$"
            icon={Gift}
            change={{ value: 15.2, type: 'increase' }}
          />
        </Card>
        
        <Card>
          <StatDisplay
            label="Total Likes Received"
            value={totalLikesReceived.toLocaleString()}
            icon={Users}
            change={{ value: 23.8, type: 'increase' }}
          />
        </Card>
        
        <Card>
          <StatDisplay
            label="Average Reward per Like"
            value={avgRewardPerLike.toFixed(4)}
            prefix="$"
            icon={TrendingUp}
          />
        </Card>
      </div>

      {/* Detailed View */}
      <Card>
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-heading font-semibold text-text-primary">
            Reward Activity
          </h3>
          
          <div className="flex space-x-md">
            <Button
              variant={activeTab === 'transactions' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('transactions')}
            >
              Transactions
            </Button>
            <Button
              variant={activeTab === 'posts' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('posts')}
            >
              Posts
            </Button>
          </div>
        </div>

        {activeTab === 'transactions' ? (
          <div className="space-y-md">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-xl text-text-secondary">
                <Gift className="w-12 h-12 mx-auto mb-md opacity-50" />
                <p>No transactions yet</p>
                <p className="text-caption mt-sm">
                  Start receiving likes to see tip transactions here
                </p>
              </div>
            ) : (
              recentTransactions.map((transaction) => (
                <div 
                  key={transaction.transactionId}
                  className="flex items-center justify-between p-md bg-bg rounded-md"
                >
                  <div className="flex items-center space-x-md">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                      <Gift className="w-5 h-5 text-bg" />
                    </div>
                    <div>
                      <div className="text-body font-medium text-text-primary">
                        ${transaction.amount.toFixed(4)} USDC
                      </div>
                      <div className="text-caption text-text-secondary">
                        {format(new Date(transaction.timestamp), 'MMM dd, yyyy HH:mm')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-md">
                    <div className="text-right">
                      <div className="text-caption text-text-secondary">
                        To: {transaction.recipientWallet.slice(0, 6)}...{transaction.recipientWallet.slice(-4)}
                      </div>
                      {transaction.txHash && (
                        <div className="text-caption text-primary">
                          View on Explorer
                        </div>
                      )}
                    </div>
                    {transaction.txHash && (
                      <ExternalLink className="w-4 h-4 text-text-secondary" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-md">
            {recentPosts.length === 0 ? (
              <div className="text-center py-xl text-text-secondary">
                <TrendingUp className="w-12 h-12 mx-auto mb-md opacity-50" />
                <p>No posts tracked yet</p>
                <p className="text-caption mt-sm">
                  Your Farcaster posts will appear here once you start receiving engagement
                </p>
              </div>
            ) : (
              recentPosts.map((post) => (
                <div 
                  key={post.postId}
                  className="flex items-center justify-between p-md bg-bg rounded-md"
                >
                  <div className="flex items-center space-x-md">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-caption">
                        {post.platform.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="text-body font-medium text-text-primary">
                        {post.likeCount} likes
                      </div>
                      <div className="text-caption text-text-secondary">
                        {format(new Date(post.timestamp), 'MMM dd, yyyy HH:mm')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-md">
                    <div className="text-right">
                      <div className="text-body font-medium text-text-primary">
                        ${post.rewardDistributed.toFixed(4)}
                      </div>
                      <div className="text-caption text-text-secondary">
                        Rewards Distributed
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-text-secondary" />
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
