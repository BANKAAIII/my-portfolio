import React from 'react'
import CardRStack, { singleCard } from '../ui/cardRStack';

const INITIAL_CARDS: singleCard[] = [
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

const StackLandingPage = () => {
  return (
    <div className="flex w-screen min-h-screen items-center justify-center" >
      <CardRStack totalStack={INITIAL_CARDS} />
    </div>
  )
}

export default StackLandingPage;
