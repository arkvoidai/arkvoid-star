import React from 'react';
import { AttentionBudgetDemo } from './AttentionBudgetDemo';
import { RuleGateDemo } from './RuleGateDemo';

export const LoopModulesBand: React.FC = () => {
  return (
    <div className="ark-container pb-14 md:pb-24 space-y-8 md:space-y-10">
      <RuleGateDemo />
      <AttentionBudgetDemo />
    </div>
  );
};
