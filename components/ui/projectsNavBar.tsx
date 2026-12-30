"use client"

import { usePathname } from 'next/navigation'
import React, { useState, useRef, useEffect } from 'react'

const ProjectsNavBar :React.FC = () => {

    const pathname = usePathname()
    const [hidden,setHidden] = useState(false);
    const lastYRef = useRef(0);
    const tickingRef = useRef(false);

    useEffect(() => {
        lastYRef.current = window.scrollY;
    
        const handleScroll = () => {
          if (tickingRef.current) return;
    
          tickingRef.current = true;
          window.requestAnimationFrame(() => {
            const currentY = window.scrollY;
            const delta = currentY - lastYRef.current;
    
            if (currentY <= 16) {
              setHidden(false);
            } else if (delta > 8) {
              // Scrolling down
              setHidden(true);
            } else if (delta < -8) {
              // Scrolling up
              setHidden(false);
            }
    
            lastYRef.current = currentY;
            tickingRef.current = false;
          });
        };
    
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

  return (
    <div className="absolute z-999 flex w-full h-[30px] top-0 items-center justify-center text-4xl bg-amber-50/20" >
      Navbar
    </div>
  )
}

export default ProjectsNavBar;
