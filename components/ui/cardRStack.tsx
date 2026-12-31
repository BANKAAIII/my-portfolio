import { AnimatePresence } from 'framer-motion';
import React from 'react'
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface singleCard{
    id: string;
    title: string;
    subtitle: string;
    content: string;
    accentColor: string; // e.g., '#6366f1'
}

interface cardRStackProps{
    totalStack: singleCard[];
}



const CardRStack : React.FC<cardRStackProps> = ({
    totalStack,
}) => {
  
  const [cards, setCards] = React.useState<singleCard[]>(totalStack);

  const [joinFromLeft, setJoinFromLeft] = React.useState<boolean>(false);
  const [joinFromRight, setJoinFromRight] = React.useState<boolean>(false);

  const [isAnimating, setIsAnimating] = React.useState<boolean>(false);

  const midIndex = Math.floor(cards.length / 2);
  const lShuffleCardIndex = midIndex+1;
  const rShuffleCardIndex = midIndex-1;

  const shuffle = React.useCallback(
  (direction: 'left' | 'right') => {
    if (isAnimating || cards.length <= 1) return;

    setIsAnimating(true);
    if (direction === 'left') {
      setJoinFromLeft(true);
      setJoinFromRight(false);
    } else {
      setJoinFromRight(true);
      setJoinFromLeft(false);
    }

    // 1. At 300ms: clear the exit flags FIRST so the new middle card
    //    doesn't inherit the shuffle arc, then rotate the deck.
    setTimeout(() => {
      setJoinFromLeft(false);
      setJoinFromRight(false);
      setCards((prev) => {
        if (prev.length <= 1) return prev;
        return direction === 'left'
          ? [...prev.slice(1), prev[0]] // C moves left, right card (D) comes to center
          : [prev[prev.length - 1], ...prev.slice(0, -1)]; // C moves right, left card (B) comes to center
      });
    }, 300);

    // 2. Unlock controls once the slide-in finishes
    setTimeout(() => {
      setIsAnimating(false);
    }, 550);
  },
  [isAnimating, cards.length]
);

  return (
    <div className="flex flex-col space-y-[5dvh] justify-center items-center mt-[5dvh] mb-[5dvh]" >
        {/* card stage : div dimensions for a card to flex into */}
        <div className="relative flex w-[clamp(15rem,28vw,30rem)] h-[40dvh] rounded-4xl    " >
         <AnimatePresence mode="wait" initial={false}>
            {cards.map( (card,index)=>{
                const frontCard =index === midIndex;
                const isShufflingRight = frontCard && joinFromRight;
                const isShufflingLeft = frontCard && joinFromLeft;

                // Distance from front card.
                const distance = Math.abs(index - midIndex);
                const fanDirection = index<midIndex ? -1 : index>midIndex ? 1 : 0;

                const restingRotate = frontCard? 0 : Math.min(distance*3,10)*fanDirection;
                const restingX = frontCard? 0 : Math.min(distance*17,28)*fanDirection;
                const restingY = frontCard? 0 : Math.min(distance*6,18)*fanDirection;
                const restingScale = 1 - Math.min(distance*0.08,0.2);
                const restingZIndex = frontCard
                ? cards.length * 2
                : (cards.length - distance) * 2 + (index < midIndex ? 1 : 0);

                return(
                    <motion.div
                        key = {card.id}
                        layout
                        initial = {false}
                        animate = {
                            isShufflingLeft
                            ? {
                                x:[ 0 , -40 , -30 ],
                                y:[ 0 , -20 , 0 ],
                                rotate:[ 0 , -10 , -5 ],
                                scale:[ 1 , 0.95 , 0.9 ],
                                zIndex: cards.length * 2 + 10,
                            }:
                            isShufflingRight
                            ? {
                                x:[ 0 , 40 , 30 ],
                                y:[ 0 , -20 , 0 ],
                                rotate:[ 0 , 10 , 5 ],
                                scale:[ 1 , 0.95 , 0.9 ],
                                zIndex: cards.length * 2 + 10,
                            }:
                            {
                                x: restingX,
                                y: restingY,
                                rotate: restingRotate,
                                scale: restingScale,
                                zIndex: restingZIndex,
                                opacity: distance > 3 ? 0 : 1 - distance*0.03,
                            }
                        }

                    transition={{
                        duration: isShufflingLeft || isShufflingRight ? 0.52 : 0.45,
                        ease:[0.22,1,0.36,1],
                    }}
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15  p-6 text-white shadow-2xl will-change-transform`}
                    style={{
                    backgroundColor: card.accentColor,
                    boxShadow: frontCard
                        ? '0 25px 50px -12px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255,255,255,0.08)'
                        : '0 10px 30px -10px rgba(0, 0, 0, 0.4)',
                    transformOrigin: 'center bottom',
                    }}
                   >
                    {/* */}
                    <motion.div
                     animate={{ opacity: frontCard ? 1 : 0.6 }}
                     transition={{ duration: 0.25 }}
                     className="space-y-3"
                     >
                         <p className="text-[clamp(0.8rem,1.2vw,1rem)] font-semibold uppercase tracking-widest text-zinc-200">
                                {card.subtitle}
                            </p>
                            <h3 className="text-[clamp(1.7rem,3.5vw,2.2rem)] font-bold tracking-tight">
                                {card.title}
                            </h3>
                            <p className="text-[clamp(0.8rem,1vw,1.5rem)] leading-relaxed text-zinc-200">
                                {card.content}
                         </p>
                    </motion.div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[clamp(0.8rem,1.2vw,1.5rem)] text-zinc-300">
                  <span>Card ID: {card.id}</span>
                  <span>{frontCard ? 'Active' : `Stack #${distance}`}</span>
                </div>
                </motion.div>
                );
            } )}
         </AnimatePresence>   
        </div>
        
        <div className="flex items-center gap-10">
        <button
          onClick={() => shuffle('right')}
          disabled={isAnimating}
          className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-[clamp(1rem,1.7vw,2rem)] font-medium text-white transition hover:bg-zinc-800 active:scale-95 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Back 
        </button>

        <button
          onClick={() => shuffle('left')}
          disabled={isAnimating}
          className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[clamp(1rem,1.7vw,2rem)] font-medium text-zinc-950 transition hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
        >
          Forward 
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      

    </div>
  )
}

export default CardRStack;
