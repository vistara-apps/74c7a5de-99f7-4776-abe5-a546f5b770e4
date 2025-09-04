'use client';

import { useState, useEffect } from 'react';
import { Creator, Post, TipTransaction, StakedAsset, DashboardMetrics } from '../types';

// Mock data for demonstration
const mockCreator: Creator = {
  fId: 'fc-12345',
  walletAddress: '0x1234567890123456789012345678901234567890',
  stakedAmount: 1500.00,
  rewardPoolSettings: {
    tipAmountPerLike: 0.01,
    minYieldThreshold: 0.001,
    maxTipsPerPost: 100,
  },
};

const mockStakedAssets: StakedAsset[] = [
  {
    stakedAssetId: 'stake-1',
    creatorId: 'fc-12345',
    assetType: 'USDC',
    amount: 1000.00,
    depositTimestamp: new Date('2024-01-15'),
    currentYield: 45.67,
    apr: 4.5,
  },
  {
    stakedAssetId: 'stake-2',
    creatorId: 'fc-12345',
    assetType: 'ETH',
    amount: 0.25,
    depositTimestamp: new Date('2024-02-01'),
    currentYield: 18.34,
    apr: 5.2,
  },
];

const mockPosts: Post[] = [
  {
    postId: 'post-1',
    platform: 'farcaster',
    creatorId: 'fc-12345',
    url: 'https://warpcast.com/user/cast-1',
    likeCount: 42,
    rewardDistributed: 0.42,
    timestamp: new Date('2024-12-15T10:30:00Z'),
  },
  {
    postId: 'post-2',
    platform: 'farcaster',
    creatorId: 'fc-12345',
    url: 'https://warpcast.com/user/cast-2',
    likeCount: 28,
    rewardDistributed: 0.28,
    timestamp: new Date('2024-12-14T15:20:00Z'),
  },
];

const mockTransactions: TipTransaction[] = [
  {
    transactionId: 'tx-1',
    postId: 'post-1',
    recipientWallet: '0xabcdef1234567890abcdef1234567890abcdef12',
    amount: 0.01,
    timestamp: new Date('2024-12-15T10:35:00Z'),
    txHash: '0x1a2b3c4d5e6f7890123456789012345678901234567890123456789012345678',
  },
  {
    transactionId: 'tx-2',
    postId: 'post-1',
    recipientWallet: '0x9876543210987654321098765432109876543210',
    amount: 0.01,
    timestamp: new Date('2024-12-15T10:45:00Z'),
    txHash: '0x9876543210abcdef9876543210abcdef9876543210abcdef9876543210abcdef',
  },
];

export function useYieldTip() {
  const [creator, setCreator] = useState<Creator>(mockCreator);
  const [stakedAssets, setStakedAssets] = useState<StakedAsset[]>(mockStakedAssets);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [tipTransactions, setTipTransactions] = useState<TipTransaction[]>(mockTransactions);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate derived metrics
  const metrics: DashboardMetrics = {
    totalStaked: stakedAssets.reduce((sum, asset) => sum + asset.amount, 0),
    totalYieldGenerated: stakedAssets.reduce((sum, asset) => sum + asset.currentYield, 0),
    totalRewardsDistributed: tipTransactions.reduce((sum, tx) => sum + tx.amount, 0),
    totalLikesReceived: posts.reduce((sum, post) => sum + post.likeCount, 0),
    avgLikesPerPost: posts.length > 0 ? posts.reduce((sum, post) => sum + post.likeCount, 0) / posts.length : 0,
    activeStakers: 1, // Current user only for now
  };

  // Stake assets function
  const stakeAssets = async (assetType: string, amount: number) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newStakedAsset: StakedAsset = {
      stakedAssetId: `stake-${Date.now()}`,
      creatorId: creator.fId,
      assetType: assetType as 'USDC' | 'ETH' | 'WETH',
      amount,
      depositTimestamp: new Date(),
      currentYield: 0,
      apr: assetType === 'USDC' ? 4.5 : 5.2,
    };
    
    setStakedAssets(prev => [...prev, newStakedAsset]);
    setCreator(prev => ({
      ...prev,
      stakedAmount: prev.stakedAmount + amount,
    }));
    
    setIsLoading(false);
  };

  // Update reward settings
  const updateRewardSettings = async (settings: any) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setCreator(prev => ({
      ...prev,
      rewardPoolSettings: {
        ...prev.rewardPoolSettings,
        ...settings,
      },
    }));
    
    setIsLoading(false);
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate yield accumulation
      setStakedAssets(prev => 
        prev.map(asset => ({
          ...asset,
          currentYield: asset.currentYield + (asset.amount * asset.apr / 100 / 365 / 24), // Hourly yield
        }))
      );
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return {
    creator,
    stakedAssets,
    posts,
    tipTransactions,
    metrics,
    isLoading,
    stakeAssets,
    updateRewardSettings,
  };
}
