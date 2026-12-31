'use client'; // Required if you are using Next.js App Router

import React, { useState } from 'react';
import { CardStack, CardItem } from '@/components/ui/cardStack';

const INITIAL_CARDS: CardItem[] = [
  {
    id: 'card-1',
    subtitle: 'Step 01 · Architecture',
    title: 'State-Driven Ordering',
    content: 'The card at index 0 is always active. Shuffling rotates the array only after the card clears the apex.',
    accentColor: '#6366f1',
  },
  {
    id: 'card-2',
    subtitle: 'Step 02 · Motion',
    title: 'GPU-Only Transforms',
    content: 'Animating strictly x, y, rotate, scale, and opacity keeps the shuffle locked at a smooth 60–120fps.',
    accentColor: '#ec4899',
  },
  {
    id: 'card-3',
    subtitle: 'Step 03 · Interaction',
    title: 'Dual Stack Triggers',
    content: 'Use onJoinFromLeft and onJoinFromRight callbacks to hook up analytics, sounds, or API calls.',
    accentColor: '#10b981',
  },
  {
    id: 'card-4',
    subtitle: 'Step 04 · Accessibility',
    title: 'Keyboard Navigation',
    content: 'Press Enter or Right Arrow to move forward, and Left Arrow to send the card to the right stack.',
    accentColor: '#f59e0b',
  },
];

interface HistoryEntry {
  id: string;
  title: string;
  direction: 'left' | 'right';
  timestamp: string;
}

export default function ShuffleDemoPage() {
  // Page-level state driven by your two stack triggers
  const [leftStackCount, setLeftStackCount] = useState(0);
  const [rightStackCount, setRightStackCount] = useState(0);
  const [lastAction, setLastAction] = useState<string>('Ready to shuffle');
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Handler when the front card joins the LEFT bottom stack (Forward / Enter)
  const handleJoinFromLeft = (card: CardItem) => {
    setLeftStackCount((prev) => prev + 1);
    setLastAction(`Moved "${card.title}" → Left Bottom Stack`);
    setHistory((prev) => [
      {
        id: `${card.id}-${Date.now()}`,
        title: card.title,
        direction: 'left',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      },
      ...prev.slice(0, 4), // Keep latest 5 logs
    ]);
  };

  // Handler when the front card joins the RIGHT bottom stack (Backward)
  const handleJoinFromRight = (card: CardItem) => {
    setRightStackCount((prev) => prev + 1);
    setLastAction(`Moved "${card.title}" → Right Bottom Stack`);
    setHistory((prev) => [
      {
        id: `${card.id}-${Date.now()}`,
        title: card.title,
        direction: 'right',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      },
      ...prev.slice(0, 4),
    ]);
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center justify-center gap-12 px-6 py-16 lg:grid-cols-12">
        
        {/* Left Column: Page Copy & Live Trigger Metrics */}
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">
              Interactive UI Showcase
            </span>
            <h1 className="text-4xl font-bold tracking-tight">
              Card Stack Shuffle
            </h1>
            <p className="text-sm leading-relaxed text-zinc-700">
              Use the buttons below the deck or press{' '}
              <kbd className="rounded border border-zinc-400 bg-zinc-300 px-1.5 py-0.5 font-mono text-xs text-zinc-900">
                Enter
              </kbd>
              ,{' '}
              <kbd className="rounded border border-zinc-400 bg-zinc-300 px-1.5 py-0.5 font-mono text-xs text-zinc-900">
                →
              </kbd>{' '}
              , or{' '}
              <kbd className="rounded border border-zinc-400 bg-zinc-300 px-1.5 py-0.5 font-mono text-xs text-zinc-900">
                ←
              </kbd>{' '}
              to cycle the deck.
            </p>
          </div>

          {/* Live Counters bound to the two state variables */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl  bg-zinc-300/60 p-4">
              <p className="text-xs text-zinc-600">Left Stack Triggers</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-400">
                {leftStackCount}
              </p>
            </div>
            <div className="rounded-xl  bg-zinc-300/60 p-4">
              <p className="text-xs text-zinc-600">Right Stack Triggers</p>
              <p className="mt-1 text-2xl font-semibold text-indigo-400">
                {rightStackCount}
              </p>
            </div>
          </div>

          {/* Action Log */}
          <div className="rounded-xl  bg-zinc-900/40 p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-800">
                Trigger Log
              </span>
              <span className="text-xs text-zinc-500">{lastAction}</span>
            </div>

            {history.length === 0 ? (
              <p className="text-xs text-zinc-600">No shuffles yet.</p>
            ) : (
              <ul className="space-y-2">
                {history.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between rounded-lg bg-zinc-900 px-3 py-2 text-xs"
                  >
                    <span className="truncate font-medium text-zinc-200">
                      {entry.title}
                    </span>
                    <div className="ml-3 flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          entry.direction === 'left'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-indigo-500/15 text-indigo-400'
                        }`}
                      >
                        {entry.direction === 'left' ? 'LEFT STACK' : 'RIGHT STACK'}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {entry.timestamp}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column: The CardStack Component */}
        <div className="flex items-center justify-center rounded-3xl bg-zinc-900/30 py-8 lg:col-span-7">
          <CardStack
            initialCards={INITIAL_CARDS}
            onJoinFromLeft={handleJoinFromLeft}
            onJoinFromRight={handleJoinFromRight}
          />
        </div>

      </div>
    </main>
  );
}