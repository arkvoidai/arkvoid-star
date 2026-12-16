import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, Card, Chip } from '../../components/primitives';
import { CheckSealIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { resetRuleGateDemo, triggerRuleGateDemo, useLoopState } from './loopStore';

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

export const RuleGateDemo: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const { ruleGateStage } = useLoopState();

  const isIdle = ruleGateStage === 'idle';
  const isTraveling = ruleGateStage === 'traveling';
  const isRejected = ruleGateStage === 'rejected';

  return (
    <Card
      radius="panel"
      className="p-6 sm:p-8 md:p-10 border border-[var(--mist)] bg-[var(--paper)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[var(--mist)]">
        <div className="space-y-2 max-w-[54ch]">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-[2px] bg-[var(--cinnabar)] shrink-0"
              aria-hidden="true"
            />
            <span className="type-mono-label text-[var(--slate)]">
              Rule Gate Demo · Characters suggest, the world decides
            </span>
          </div>
          <h3 className="type-h3 text-[var(--ink)]">
            Test what happens when an AI character breaks world law.
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            variant="primary"
            onClick={() => triggerRuleGateDemo(reducedMotion)}
            disabled={isTraveling}
          >
            Ask Seren to do something impossible
          </Button>
          {!isIdle ? (
            <Button variant="secondary" arrow={false} onClick={resetRuleGateDemo}>
              Reset
            </Button>
          ) : null}
        </div>
      </div>

      {/* Proposal -> Rule Gate -> Verdict Diagram */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left Node: Seren Proposes */}
        <div className="lg:col-span-4 rounded-[24px] p-5 bg-[var(--porcelain)] border border-[var(--mist)] min-h-[152px] flex flex-col justify-between">
          <span className="type-mono-label text-[10px] text-[var(--slate)]">
            01 · CHARACTER PROPOSES
          </span>
          {isIdle ? (
            <p className="text-[14.5px] text-[var(--slate-soft)] mt-3">
              Press the button above to ask Seren to bypass realm progression.
            </p>
          ) : (
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: ARK_CURVE }}
              className="mt-3"
            >
              <p className="text-[16px] font-medium text-[var(--ink)] leading-[1.45]">
                &ldquo;I will fly to the Sky Realms now.&rdquo;
              </p>
              <span className="mt-2 inline-block type-mono-label text-[10px] text-[var(--ultramarine)]">
                INTENT: REALM_TRAVEL(SKY_REALMS)
              </span>
            </motion.div>
          )}
        </div>

        {/* Center: SVG Stroke-Draw Path into Rule Gate */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center py-2">
          <svg
            viewBox="0 0 320 96"
            className="w-full max-w-[320px] h-[88px] overflow-visible"
            aria-hidden="true"
          >
            {/* Baseline dashed track */}
            <path
              d="M 12 48 H 134"
              stroke="#E4E8F2"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 186 48 H 308"
              stroke="#E4E8F2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="5 5"
            />

            {/* Animated proposal stroke path into Rule Gate */}
            {!isIdle ? (
              <motion.path
                d="M 12 48 H 146"
                fill="none"
                stroke="#2A3BFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.65, ease: ARK_CURVE }}
              />
            ) : null}

            {/* Deflected counter-proposal stroke out of Rule Gate */}
            {isRejected ? (
              <motion.path
                d="M 176 48 C 218 48, 224 22, 306 22"
                fill="none"
                stroke="#E5482F"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.42, ease: ARK_CURVE }}
              />
            ) : null}

            {/* Central Rule Gate Pillars */}
            <rect
              x="146"
              y="14"
              width="28"
              height="68"
              rx="10"
              fill={isRejected ? '#E5482F' : isTraveling ? '#2A3BFF' : '#0A0D18'}
              style={{ transition: 'fill 220ms ease' }}
            />
            <path
              d={isRejected ? 'M154 42 L166 54 M166 42 L154 54' : 'M160 36 V60'}
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="type-mono-label text-[10px] text-[var(--slate)]">
            {isIdle
              ? 'RULE GATE READY'
              : isTraveling
                ? 'CHECKING WORLD RULES...'
                : 'BLOCKED AT RULE R-12'}
          </span>
        </div>

        {/* Right Node: Rule Gate Verdict & Counter-Proposal */}
        <div
          className={`lg:col-span-4 rounded-[24px] p-5 border min-h-[152px] flex flex-col justify-between transition-colors ${
            isRejected
              ? 'bg-[var(--paper)] border-[var(--cinnabar)]/45 shadow-[0_14px_34px_-16px_rgba(229,72,47,0.28)]'
              : 'bg-[var(--porcelain)] border-[var(--mist)]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="type-mono-label text-[10px] text-[var(--slate)]">
              02 · WORLD VERDICT
            </span>
            {isRejected ? (
              <Chip tone="cinnabar" sealMark className="!py-0.5 !px-2.5 !text-[10px]">
                Rejected · Rule R-12
              </Chip>
            ) : (
              <span className="text-[var(--slate-soft)]">
                <CheckSealIcon size={15} />
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {isRejected ? (
              <motion.div
                key="rejected"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: ARK_CURVE }}
                className="mt-3 space-y-2"
              >
                <p className="text-[14.5px] font-medium text-[var(--ink)] leading-[1.45]">
                  Rejected · Rule R-12: Seren has not reached the Sky Realms.
                </p>
                <p className="text-[14px] text-[var(--ultramarine)] leading-[1.45]">
                  Counter-proposal: She asks you to carry her message there.
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[14px] text-[var(--slate-soft)] mt-3"
              >
                {isTraveling
                  ? 'Evaluating lineage, realm tier, and physical constraints...'
                  : 'Every proposed action is verified before the permanent record accepts it.'}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
};
