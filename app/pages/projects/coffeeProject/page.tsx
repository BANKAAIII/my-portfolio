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
     <div className="flex flex-col items-center justify-start w-[80vw] h-[25dvh]  mt-20" >
        {/* Title and Description */}
        <div className="flex space-x-[3.1vw] flex-col md:flex-row items-center justify-center md:justify-between text-center md:text-start  w-full h-[15dvh] " >
          <div className="text-[clamp(2.2rem,3.5vw,6rem)] font-medium font-sans" >Coffee Website</div>
          <div className="text-[clamp(1.2rem,2vw,2.5rem)] font-sans" >An e-commerce platform for cafe’s to take their own 
order’s and deliveries.
  order’s and deliveries.</div>
        </div>
        <div className="flex flex-row w-full h-[10vw] md:h-[7dvh] mt-[1dvh] items-center justify-center md:justify-end space-x-4 overflow-hidden" >
        <button className="flex items-center justify-center shadow-2xl active:scale-[1.2] bg-white  rounded-full h-[80%] sm:h-[70%] aspect-square" >
          <Heart  className={`${like? "fill-black":""} flex p-1 scale-[1.6]`} onClick={()=>{setLike(!like)}} ></Heart>
        </button>
        <button className="flex items-center justify-center shadow-2xl  active:scale-[1.2] bg-white p-4 rounded-full h-[80%] sm:h-[70%] aspect-square" >
          <Copy  className={` flex p-1 scale-[1.4] `} onClick={()=>{setCopy(!copy)}} ></Copy>
        </button>
        <button className="flex items-center justify-center h-[70%] hover:scale-[1.1] p-4 m-2 rounded-full text-amber-50 text-[clamp(0.7rem,1.5vw,1.7rem)] bg-black hover:shadow-2xl" onClick={()=>{window.open('https://coffee-website-ten-eta.vercel.app/')}} >see Live<div className="flex w-[1dvh] aspect-square m-2 animate-pulse rounded-full bg-emerald-400" ></div></button>
        </div>
      </div>
      {/* cover image */}
      <div className="flex   justify-center flex-row mb-[2dvh] p-[5vw]" >
        <img src={"/coffeeFrame.jpg"} alt="" className="flex aspect-auto rounded-2xl shadow-2xl" ></img>
      </div>

      {/* Challenge */}
      <div className="flex flex-col items-center justify-center mb-[8dvh]" >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.7rem,3vw,3.5rem)] font-medium" >The Challenge</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >Coder Coffee needed a bold, high-converting storefront that breaks away from generic café templates and reflects modern developer culture. The goal was to pair dramatic editorial product photography with a snappy, interactive menu and a seamless global ordering flow - without sacrificing layout responsiveness or performance across screen sizes.</div>
      </div>

      {/* shuffleCard */}
      <CardRStack totalStack={INITIAL_CARDS} />

      {/* Design */}
      <div className="flex flex-col items-center justify-center] " >
        {/* challenge heading */}
        <div className="flex text-[clamp(1.7rem,3vw,3.5rem)] font-medium mt-[8dvh]" >The Design</div>
        {/* challenge description */}
        <div className="flex w-[80%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh] mb-[6dvh]" >The Coder Coffee storefront is crafted to feel sharp, energetic, and unmistakably tailored for builders—combining moody dark-mode minimalism with warm amber highlights that invite action. It establishes a clear visual journey from brand storytelling straight to checkout.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Kicks off with a high-contrast matte-black hero featuring the signature Blvck Tumbler, bold display typography, and an electric orange focal ring that immediately pulls the eye to the centerpiece product.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Transitions seamlessly into a crisp light-mode menu section with warm yellow category indicators and clean three-column product cards (e.g., Club Sandwich, Ham Sandwich, Veggie Sandwich) displaying clear INR pricing.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Balances utility and brand identity in the middle band with a compact shipping form paired with a dotted world map, followed by a minimalist overhead coffee-and-keyboard banner driving Google Play and App Store downloads.</div>
        <div className="flex w-[70%] text-[clamp(1.1rem,1.5vw,2rem)] text-center mt-[2dvh]" >• Closes with a bold golden-amber footer anchored by brand copy, quick links, social icons, and accepted payment badges to keep navigation and trust signals effortless to scan.</div>
      </div>
      <div className="flex" >
        <img src={"/coffeeFullFrame.jpg"} className={"scale-[0.7]"} ></img>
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
