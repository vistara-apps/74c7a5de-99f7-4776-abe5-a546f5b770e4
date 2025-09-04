export interface Creator {
  fId: string;
  walletAddress: string;
  stakedAmount: number;
  rewardPoolSettings: {
    tipAmountPerLike: number;
    minYieldThreshold: number;
    maxTipsPerPost: number;
  };
}

export interface Post {
  postId: string;
  platform: 'farcaster' | 'twitter';
  creatorId: string;
  url: string;
  likeCount: number;
  rewardDistributed: number;
  timestamp: Date;
}

export interface TipTransaction {
  transactionId: string;
  postId: string;
  recipientWallet: string;
  amount: number;
  timestamp: Date;
  txHash?: string;
}

export interface StakedAsset {
  stakedAssetId: string;
  creatorId: string;
  assetType: 'USDC' | 'ETH' | 'WETH';
  amount: number;
  depositTimestamp: Date;
  currentYield: number;
  apr: number;
}

export interface DashboardMetrics {
  totalStaked: number;
  totalYieldGenerated: number;
  totalRewardsDistributed: number;
  totalLikesReceived: number;
  avgLikesPerPost: number;
  activeStakers: number;
}
