'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { StatDisplay } from './StatDisplay';
import { ProgressCircle } from './ProgressCircle';
import { TrendingUp, DollarSign, Coins, Settings } from 'lucide-react';
import { StakedAsset } from '../types';

interface StakingInterfaceProps {
  stakedAssets: StakedAsset[];
  totalYield: number;
  onStake: (assetType: string, amount: number) => void;
  onUpdateSettings: (settings: any) => void;
}

export function StakingInterface({ 
  stakedAssets, 
  totalYield, 
  onStake, 
  onUpdateSettings 
}: StakingInterfaceProps) {
  const [selectedAsset, setSelectedAsset] = useState<'USDC' | 'ETH'>('USDC');
  const [stakeAmount, setStakeAmount] = useState('');
  const [tipAmount, setTipAmount] = useState('0.01');
  const [isStaking, setIsStaking] = useState(false);

  const totalStaked = stakedAssets.reduce((sum, asset) => sum + asset.amount, 0);
  const avgApr = stakedAssets.length > 0 
    ? stakedAssets.reduce((sum, asset) => sum + asset.apr, 0) / stakedAssets.length 
    : 0;

  const handleStake = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) return;
    
    setIsStaking(true);
    try {
      await onStake(selectedAsset, parseFloat(stakeAmount));
      setStakeAmount('');
    } catch (error) {
      console.error('Staking failed:', error);
    }
    setIsStaking(false);
  };

  const handleUpdateSettings = () => {
    onUpdateSettings({
      tipAmountPerLike: parseFloat(tipAmount),
      minYieldThreshold: 0.001,
      maxTipsPerPost: 100,
    });
  };

  return (
    <div className="space-y-lg">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card>
          <StatDisplay
            label="Total Staked"
            value={totalStaked.toFixed(2)}
            prefix="$"
            icon={Coins}
            change={{ value: 12.5, type: 'increase' }}
          />
        </Card>
        
        <Card>
          <StatDisplay
            label="Total Yield Generated"
            value={totalYield.toFixed(4)}
            prefix="$"
            icon={TrendingUp}
            change={{ value: 8.3, type: 'increase' }}
          />
        </Card>
        
        <Card>
          <StatDisplay
            label="Average APR"
            value={avgApr.toFixed(1)}
            suffix="%"
            icon={DollarSign}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Staking Interface */}
        <Card>
          <h3 className="text-heading font-semibold text-text-primary mb-lg">
            Stake Assets
          </h3>
          
          <div className="space-y-lg">
            {/* Asset Selection */}
            <div>
              <label className="block text-body font-medium text-text-primary mb-md">
                Select Asset
              </label>
              <div className="flex space-x-md">
                {['USDC', 'ETH'].map((asset) => (
                  <button
                    key={asset}
                    onClick={() => setSelectedAsset(asset as 'USDC' | 'ETH')}
                    className={`px-lg py-md rounded-md border transition-all duration-base ${
                      selectedAsset === asset
                        ? 'border-primary bg-primary text-white'
                        : 'border-surface bg-surface text-text-primary hover:border-primary'
                    }`}
                  >
                    {asset}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Input */}
            <Input
              label="Amount to Stake"
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="0.00"
              helperText={`Minimum: 1 ${selectedAsset}`}
            />

            <Button 
              onClick={handleStake}
              loading={isStaking}
              disabled={!stakeAmount || parseFloat(stakeAmount) <= 0}
              className="w-full"
            >
              Stake {selectedAsset}
            </Button>
          </div>
        </Card>

        {/* Settings */}
        <Card>
          <h3 className="text-heading font-semibold text-text-primary mb-lg flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Reward Settings
          </h3>
          
          <div className="space-y-lg">
            <Input
              label="Tip Amount per Like"
              type="number"
              value={tipAmount}
              onChange={(e) => setTipAmount(e.target.value)}
              placeholder="0.01"
              helperText="Amount in USDC to tip per like received"
              step="0.001"
              min="0.001"
            />

            <div className="bg-bg rounded-md p-md">
              <h4 className="text-body font-medium text-text-primary mb-sm">
                Estimated Tips per Day
              </h4>
              <div className="text-caption text-text-secondary">
                Based on current yield: ~{Math.floor(totalYield / parseFloat(tipAmount || '0.01'))} tips
              </div>
            </div>

            <Button 
              onClick={handleUpdateSettings}
              variant="outline"
              className="w-full"
            >
              Update Settings
            </Button>
          </div>
        </Card>
      </div>

      {/* Staked Assets List */}
      {stakedAssets.length > 0 && (
        <Card>
          <h3 className="text-heading font-semibold text-text-primary mb-lg">
            Your Staked Assets
          </h3>
          
          <div className="space-y-md">
            {stakedAssets.map((asset) => (
              <div 
                key={asset.stakedAssetId}
                className="flex items-center justify-between p-md bg-bg rounded-md"
              >
                <div className="flex items-center space-x-md">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-caption">
                      {asset.assetType}
                    </span>
                  </div>
                  <div>
                    <div className="text-body font-medium text-text-primary">
                      {asset.amount.toFixed(4)} {asset.assetType}
                    </div>
                    <div className="text-caption text-text-secondary">
                      APR: {asset.apr.toFixed(2)}%
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-body font-medium text-text-primary">
                    ${asset.currentYield.toFixed(4)}
                  </div>
                  <div className="text-caption text-text-secondary">
                    Yield Generated
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
