"use client"
import React, { useState } from 'react'
import CardRStack, { singleCard } from '@/components/ui/cardRStack';
import { Heart , Copy } from 'lucide-react';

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

const page = () => {
  const [like,setLike] = useState(false);
  const [copy,setCopy] = useState(false);
  return (
    <div className=" flex w-full flex-col min-h-screen justify-start items-center  z-20 bg-white relative">
     {/* Project Title + minimum description */}
     <div className="flex flex-col items-center justify-start w-[85%] h-[25dvh]  mt-20" >
        {/* Title and Description */}
        <div className="flex space-x-[3.1vw] flex-col md:flex-row items-center justify-center md:justify-between text-center md:text-start  w-full h-[15dvh] " >
          <div className="text-[clamp(2.2rem,3.5vw,5rem)]" >Agora BlockChain </div>
          <div className="text-[clamp(1.2rem,2vw,2.5rem)]" >A full Frontend Redesign and prototype for Blockachain based voting platform.
  order’s and deliveries.</div>
        </div>
        <div className="flex flex-row w-full h-[10vw] md:h-[7dvh] mt-[1dvh] items-center justify-center md:justify-end space-x-4 overflow-hidden" >
        <button className="flex items-center justify-center shadow-2xl active:scale-[1.2] bg-white  rounded-full h-[80%] sm:h-[70%] aspect-square" >
          <Heart  className={`${like? "fill-black":""} flex p-1 scale-[1.6]`} onClick={()=>{setLike(!like)}} ></Heart>
        </button>
        <button className="flex items-center justify-center shadow-2xl  active:scale-[1.2] bg-white p-4 rounded-full h-[80%] sm:h-[70%] aspect-square" >
          <Copy  className={` flex p-1 scale-[1.4] `} onClick={()=>{setCopy(!copy)}} ></Copy>
        </button>
        <button className="flex items-center justify-center h-[70%] hover:scale-[1.1] p-4 m-2 rounded-full text-amber-50 text-[clamp(0.7rem,1.5vw,1.7rem)] bg-black hover:shadow-2xl" onClick={()=>{window.open('https://agora-beta-three.vercel.app/')}} >see Live<div className="flex w-[1dvh] aspect-square m-2 animate-pulse rounded-full bg-emerald-400" ></div></button>
        </div>
      </div>
      {/* cover image */}
      <div className="flex   justify-center flex-row mb-[2dvh] p-[5vw]" >
        <img src={"/agoraFrame.jpg"} alt="" className="flex aspect-auto rounded-2xl shadow-2xl" ></img>
      </div>

      {/* Challenge */}
      <div className="flex flex-col items-center justify-center mb-[8dvh]" >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.7rem,3vw,3.5rem)] font-medium" >The Challenge</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >Agora required a complete interface evolution to match its powerful open-source capabilities. The platform’s core functionality was robust, but the user interface needed to be elevated to feel modern, intuitive, and highly professional.</div>
      </div>

      {/* shuffleCard */}
      <CardRStack totalStack={INITIAL_CARDS} />

      {/* Design */}
      <div className="flex flex-col items-center justify-center] " >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.7rem,3vw,3.5rem)] font-medium mt-[8dvh]" >The Design</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh] mb-[6dvh]" >The Agora platform makeover is crafted to feel sleek, technically precise, and entirely developer-friendly—mirroring the modern engineering ecosystem it supports. It not only introduces a highly organized visual hierarchy for complex features. </div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Kicks off with a minimal, high-impact dashboard view that combines clear activity metrics with structured data to immediately set the workspace scene.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Uses a clean multi-column layout to perfectly balance dense technical features with spacious visuals, keeping complex code platforms easy to follow.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Project sections are displayed using a modular highlight component, so users and contributors can explore open tasks, roadmaps, and repositories without cognitive overload.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >•Layout workflows utilize a consistent visual rhythm and intentional layout grids to make the entire platform feel cohesive and polished across all device tiers.</div>
      </div>
      <div className="flex" >
        <img src={"/agoraF.jpg"} className={"scale-[0.7]"} ></img>
      </div>

      {/* Challenge */}
      <div className="flex flex-col items-center justify-center mb-[8dvh]" >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.5rem,3vw,3.5rem)] font-medium" >Thank You for Visiting!</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >
Have any thoughts on this? Don't hesitate to give your feedback!
Feel free to save this shot and don't forget to leave a like .</div>
      </div>

      {/* Challenge */}
      <div className="flex flex-col items-center justify-center mb-[8dvh]" >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.3rem,2.3vw,3rem)] font-medium" >Interested in Collaborating ?</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >Let's discuss your next project!</div>
      </div>
    </div>
  )
}

export default page
