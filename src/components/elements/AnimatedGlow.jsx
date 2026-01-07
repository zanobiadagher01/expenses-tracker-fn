import React, { useEffect, useRef, useState } from 'react'

function AnimatedGlow() {
 const pinkGlowRef = useRef()
 const blueGlowRef = useRef()
  const [pos, setPos] = useState({ x: 0, y: 0 });

 useEffect(()=>{
        const handleMouseMove = (e) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
 return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
 },[])


//  useEffect(()=>{
//     if(!pinkGlowRef.current) return
    
// const rect = pinkGlowRef.current.getBoundingClientRect();
// const pinkX = rect.left;
// const pinkY = rect.top;

//   pinkGlowRef.current.style.transform =
//     `translate(${pinkX - pos.x/100}px, ${pinkY + pos.y/100}px)`;
    
//  },[pos])


  return (
    <div>
        <div ref={pinkGlowRef} className='animate-pulse bottom-0 left-0 w-[200px] h-[300px] opacity-90 rounded-full blur-[100px] bg-pink-300 absolute block'></div>
        <div ref={blueGlowRef} className='animate-pulse top-0 right-0 w-[200px] h-[300px]  opacity-90 rounded-full blur-[100px] bg-blue-500 absolute block'></div>
    </div>
  )
}

export default AnimatedGlow
