import React from 'react'
import aboutImg from "../assets/about.svg";

const About = () => {
  return (
    <div className="w-screen min-h-screen md:h-[635px] bg-[#e3ecec] flex flex-col md:flex-row justify-center items-center md:items-start pt-6 md:pt-[90px] px-4 md:px-0 gap-6 md:gap-0 font-josefin">
      <div className="w-full md:w-[620px] h-auto md:h-[450px] border border-black/5 rounded-[5px] relative p-4 md:p-0">
        <p className="text-4xl md:text-[80px] font-bold text-[#124848] md:left-[45px] md:top-[-50px] md:relative mb-4 md:mb-0">
          About
        </p>
        <div className="space-y-2 md:space-y-0">
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            A Food Product Explorer that helps
          </p>
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            users <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">search,</span> <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">filter,</span> and <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">analyze</span>
          </p>
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            food items using real-world data.
          </p>
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            Discover <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">ingredients,</span> <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">nutrition,</span>
          </p>
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">grades,</span> and <span className="font-dancing text-2xl md:text-[36px] text-[#124848]">product details</span> with a
          </p>
          <p className="text-lg md:text-[30px] font-bold md:left-[45px] md:top-[10px] md:relative text-[#5c7070]">
            smooth and responsive experience.
          </p>
        </div>
      </div>
      <div className="hidden md:block h-[450px] w-[540px]">
      </div>
    </div>
  )
}

export default About
