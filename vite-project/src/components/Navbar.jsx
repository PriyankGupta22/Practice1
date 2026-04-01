import React from "react";
import {useState, useLayoutEffect, useRef} from 'react';
import { BsCart4 } from "react-icons/bs";
import gsap from 'gsap';

const Navbar = () => {
  
  const [nav, setNav] = useState("Home")
  const navItems = ["Home", "Products", "Cart"]
  const navRef = useRef()
  const navItemsAnimation = {
    "Home" : 0,
    "Products" : 85,
    "Cart" : 170,
  }

  useLayoutEffect(() => {
    gsap.to(navRef.current, {
      x : navItemsAnimation[nav],
      duration: 0.3,
      ease: "power1.inOut"
    });
  }, [nav])

  return (
    <div className="w-screen h-auto md:h-[150px] flex flex-col md:flex-row justify-center items-center gap-3 md:gap-[160px] py-3 md:py-0 relative">

      <div className="w-full md:w-[230px] h-auto md:h-[60px] flex justify-center md:justify-center items-center gap-4 md:gap-[100px] font-josefin text-[#2a4b4b] px-4 md:left-[125px] absolute">
        <span className="font-black text-2xl md:text-[30px]">Nutri Scan</span>
      </div>

      <div className="w-full md:w-[384px] h-14 md:h-[60px] border border-black/10 flex items-center justify-center gap-2 md:gap-[20px] rounded-[30px] text-[#2a4b4b] font-josefin md:mr-[80px] font-semibold relative z-2 px-2 md:left-[50px] absolute">
        <div ref={navRef} className="w-24 md:w-[110px] h-10 md:h-[48px] rounded-[24px] absolute left-1 md:left-[5px] -z-1 bg-[#e3ecec]"></div>
        {navItems.map((item, index) => (
          <div 
            className="w-24 md:w-[110px] h-10 md:h-[48px] rounded-[24px] flex justify-center items-center text-sm md:text-[20px] pt-1 md:pt-[6px] text-[#2a4b4b] cursor-pointer"  
            onMouseEnter={() => {setNav(item)}} 
            onMouseLeave={() => {setNav("Home")}}
            key={index}
          >
            {item}
          </div>
        ))}
      </div>

    </div>
  )
}

export default Navbar
