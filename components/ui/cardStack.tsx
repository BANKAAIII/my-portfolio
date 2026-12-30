"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CardItem {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  accentColor: string; // e.g., '#6366f1'
}

interface CardStackProps {
  initialCards: CardItem[];
  onJoinFromLeft?: (card: CardItem) => void;
  onJoinFromRight?: (card: CardItem) => void;
}

export const CardStack: React.FC<CardStackProps> = ({
  initialCards,
  onJoinFromLeft,
  onJoinFromRight,
}) => {
  const [cards, setCards] = useState<CardItem[]>(initialCards);

  // Explicit state variables for triggering/tracking stack direction
  const [joinFromLeft, setJoinFromLeft] = useState<boolean>(false);
  const [joinFromRight, setJoinFromRight] = useState<boolean>(false);

  // Prevents rapid double-clicks from breaking the mid-air animation
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const midIndex = Math.floor(cards.length / 2);

  const shuffle = useCallback(
    (direction: 'left' | 'right') => {
      if (isAnimating || cards.length <= 1) return;

      setIsAnimating(true);
      const activeCard = cards[midIndex];

      // 1. Trigger the respective state variable
      if (direction === 'left') {
        setJoinFromLeft(true);
        setJoinFromRight(false);
        onJoinFromLeft?.(activeCard);
      } else {
        setJoinFromRight(true);
        setJoinFromLeft(false);
        onJoinFromRight?.(activeCard);
      }

      // 2. Move the middle card to the head of the left deck or tail of the right deck
      setTimeout(() => {
        setCards((prev) => {
          const mid = Math.floor(prev.length / 2);
          const middleCard = prev[mid];
          const firstD = prev.slice(0, mid); // Left stack
          const secondD = prev.slice(mid + 1); // Right stack

          if (direction === 'left') {
            return [middleCard, ...firstD, ...secondD];
          } else {
            return [...firstD, ...secondD, middleCard];
          }
        });
      }, 220);

      // 3. Reset animation lock and state flags once settled
      setTimeout(() => {
        setIsAnimating(false);
        setJoinFromLeft(false);
        setJoinFromRight(false);
      }, 550);
    },
    [cards, isAnimating, midIndex, onJoinFromLeft, onJoinFromRight]
  );

  // Keyboard support: Enter / ArrowRight = Forward (left stack), ArrowLeft = Backward (right stack)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        shuffle('left');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        shuffle('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shuffle]);

  return (
    <div className="flex flex-col items-center justify-center gap-10 p-8 select-none">
      {/* Card Stage */}
      <div className="relative h-[380px] w-[300px] perspective-[1200px]">
        <AnimatePresence initial={false}>
          {cards.map((card, index) => {
            const isFront = index === midIndex;
            const isExitingLeft = isFront && joinFromLeft;
            const isExitingRight = isFront && joinFromRight;

            // Distance & side relative to the center (front) card
            const distance = Math.abs(index - midIndex);
            const fanDirection = index < midIndex ? -1 : index > midIndex ? 1 : 0;

            const restingRotate = isFront ? 0 : Math.min(distance * 2.5, 10) * fanDirection;
            const restingX = isFront ? 0 : Math.min(distance * 16, 48) * fanDirection;
            const restingY = isFront ? 0 : Math.min(distance * 6, 18);
            const restingScale = 1 - Math.min(distance * 0.05, 0.2);

            return (
              <motion.div
                key={card.id}
                layout
                initial={false}
                animate={
                  isExitingLeft
                    ? {
                        // Arc up, tilt left, swing wide to join the back of the left stack
                        x: [0, -180, -24],
                        y: [0, -60, 12],
                        rotate: [0, -22, -6],
                        scale: [1, 0.96, 0.85],
                        zIndex: [cards.length + 10, cards.length + 10, 0],
                      }
                    : isExitingRight
                    ? {
                        // Arc up, tilt right, swing wide to join the back of the right stack
                        x: [0, 180, 24],
                        y: [0, -60, 12],
                        rotate: [0, 22, 6],
                        scale: [1, 0.96, 0.85],
                        zIndex: [cards.length + 10, cards.length + 10, 0],
                      }
                    : {
                        // Standard resting / promoted-to-front state
                        x: restingX,
                        y: restingY,
                        rotate: restingRotate,
                        scale: restingScale,
                        zIndex: cards.length - distance,
                        opacity: distance > 3 ? 0 : 1 - distance * 0.08,
                      }
                }
                transition={{
                  duration: isExitingLeft || isExitingRight ? 0.52 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 bg-zinc-900 p-6 text-white shadow-2xl will-change-transform"
                style={{
                  boxShadow: isFront
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255,255,255,0.08)'
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.4)',
                  transformOrigin: 'center bottom',
                }}
              >
                {/* Subtle top accent bar */}
                <div
                  className="h-1.5 w-12 rounded-full"
                  style={{ backgroundColor: card.accentColor }}
                />

                {/* Content fades smoothly so background cards stay clean */}
                <motion.div
                  animate={{ opacity: isFront ? 1 : 0.1 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    {card.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {card.content}
                  </p>
                </motion.div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-500">
                  <span>Card ID: {card.id}</span>
                  <span>{isFront ? 'Active' : `Stack #${distance}`}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => shuffle('right')}
          disabled={isAnimating}
          className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-95 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Back (Right Stack)
        </button>

        <button
          onClick={() => shuffle('left')}
          disabled={isAnimating}
          className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
        >
          Forward (Left Stack)
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Live Debug Badges for your two state triggers */}
      <div className="flex gap-3 font-mono text-xs">
        <span
          className={`rounded-md border px-3 py-1 transition ${
            joinFromLeft
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400'
              : 'border-zinc-800 bg-zinc-900 text-zinc-500'
          }`}
        >
          joinFromLeft: {String(joinFromLeft)}
        </span>
        <span
          className={`rounded-md border px-3 py-1 transition ${
            joinFromRight
              ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-400'
              : 'border-zinc-800 bg-zinc-900 text-zinc-500'
          }`}
        >
          joinFromRight: {String(joinFromRight)}
        </span>
      </div>
    </div>
  );
};