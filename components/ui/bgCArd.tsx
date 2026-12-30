import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ShowcaseProject from './showcaseProject';
import { StaticImageData } from 'next/image';
import agoraLandingPage from "../../public/agoraLandingPage.jpeg";
import {  projectsAtom } from '@/store/globalAtoms';
import { useAtom, useAtomValue } from 'jotai';
import{ projectInterface} from  "@/store/globalAtoms"
import { currentProjectAtomGlobal } from '@/store/globalAtoms';
import { easeIn , easeInOut } from 'framer-motion';
import  Image  from 'next/image';

const arrowSwapVariantsUp={
    initial:{
        y:0,
        transition:{
            duration:0.3,
            ease:easeInOut
        }
    },
    animate:{
        y:-40,
        transition:{
            duration:0.3,
            ease:easeInOut
        }
    },
    returning:{
        y:40,
        transition:{
            duration:0
        }
    }
  }

  const arrowSwapVariantsDown={
    initial:{
        y:0,
        opacity:1,
        transition:{
            duration:0.3,
            ease:easeInOut
        }
    },
    animate:{
        y:40,opacity:1,
        transition:{
            duration:0.3,
            ease:easeInOut
        }
    },
    returning:{
        y:-40,opacity:0,
        transition:{
            duration:0.01
        }
    }
  }

  type AnimationPhase = "initial" | "animate" | "returning" ;

export default function Smooth2DCornerExpand() {

  // project switch state variables
  const projects : projectInterface[] = useAtomValue<projectInterface[]>(projectsAtom);
  const [index,setindex] = useState(0);
  const [currentProjectAtom, setCurrentProjectAtom] = useAtom(currentProjectAtomGlobal);
  const [swapAnimation,setSwapAnimation] = useState<AnimationPhase>("initial");
  
  
  function handleProjectSwitch(){
    setindex( (prevIndex)=>{
      const nextIndex =( prevIndex + 1) % projects.length;
      setCurrentProjectAtom(projects[index]);
      return nextIndex;
    } )
  }

  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Track the raw scroll progress through a 200vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 2. Create a smoothed version of the scroll progress using spring physics
  // mass: weight of the spring (higher = heavier/slower)
  // stiffness: speed of the snap (higher = snappier)
  // damping: friction control to stop oscillations (higher = less bouncing)
  const smoothScroll = useSpring(scrollYProgress, {
    mass: 0.2,
    stiffness: 75,
    damping: 18,
    restDelta: 0.001 // Prevents tiny background micro-jitters
  });

  // 3. Map your coordinates to the SMOOTHED scroll instead of the raw one
  const topLeftX = useTransform(smoothScroll, [0, 1], ["15%", "0%"]);
  const topLeftY = useTransform(smoothScroll, [0, 1], ["10%", "0%"]);

  const topRightX = useTransform(smoothScroll, [0, 1], ["85%", "100%"]);
  const topRightY = useTransform(smoothScroll, [0, 1], ["10%", "0%"]);

  // 4. Compile the smooth values into your clip-path string
  const clipPathString = useTransform(
    [topLeftX, topLeftY, topRightX, topRightY],
    ([tlX, tlY, trX, trY]) => 
      `polygon(${tlX} ${tlY}, ${trX} ${trY}, 100% 100%, 0% 100%)`
  );

  return (
    // Note: Runway changed to h-[200vh] so the user has physical space to scroll!
    <div ref={containerRef} className="relative w-full h-[100vh]  overflow-x-hidden ">
      
      {/* Sticky Viewport Frame */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-end">
        
        {/* The White Canvas background with smooth mask changes */}
        <motion.div 
          style={{ clipPath: clipPathString }}
          className="w-full top-0 bg-black  text-white flex flex-col items-center justify-center px-[6vw] " 
        >
           <div className="flex w-full h-[clamp(14rem,18vw,20rem)]" />

           {/* switching projects button */}
           <div className="flex w-full  text-white flex-col md:flex-row font-inter font-light text-[clamp(1rem,1.3vw,1.4rem)] gap-5 md:gap-8 items-center justify-center md:justify-start" >
              
              <div className="opacity-[70%] " >0{currentProjectAtom?.id}/05</div>
                <motion.button
                  className="flex flex-wrap items-center justify-center  rounded-full  overflow-hidden flex-row "
                  onClick={ ()=>{
                    if(swapAnimation === "initial"){
                      setSwapAnimation("animate");
                      handleProjectSwitch();
                      }
                    }
                  }
                   >   
                       
                       <motion.div
                       variants={arrowSwapVariantsUp}
                       animate={swapAnimation}
                       onAnimationComplete={()=>{
                           if(swapAnimation === "animate"){
                               setSwapAnimation("returning")
                               setTimeout(()=>{
                                   setSwapAnimation("initial")
                               },20);
                           }
                       }}
                       className="flex flex-wrap items-center justify-center "
                           ><Image
                           width={30}
                           height={30}
                           src={"/arrow.png"}
                           alt={""}
                           className="flex w-[clamp(1.5rem,1.5vw,3rem)] aspect-square"
                       /></motion.div>
                       <motion.div
                       variants={arrowSwapVariantsDown}
                       animate={swapAnimation}
           
                       
                       className="flex flex-wrap items-center justify-center  "
                           ><Image
                           width={30}
                           height={30}
                           src={"/arrow.png"}
                           alt={""}
                           className="flex rotate-180 w-[clamp(1.5rem,1.5vw,3rem)] aspect-square"
                       /></motion.div>
                       
                    </motion.button>
                </div>

           <div className="flex flex-col w-full h-full jusitfy-start" >
            {/* switching projects button */}
            <ShowcaseProject {...projects[0]}/>
           
           </div>
          
        </motion.div>

      </div>
    </div>
  );
}