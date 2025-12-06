import { useEffect, useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RiScrollToBottomLine } from "react-icons/ri";
import Spline from "@splinetool/react-spline";


const Home = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full min-h-screen relative">

      {/* NAV */}
      <div className="w-full">

        {/* NAV BAR */}
        <div className="flex justify-center items-center px-4 py-2">

          {/* DESKTOP MENU */}
          <div className="hidden md:flex justify-center items-center mx-auto">
            <div className="mt-4 w-fit p-[2px] rounded-2xl border-white bg-gradient-to-br from-white/0 via-white/0 to-white/0 backdrop-blur-xl shadow-[0px_4px_50px_rgba(255,255,255,0.7)]">
              <div className="bg-white/10 rounded-2xl px-6 py-3 flex justify-center items-center">
                <div className="text-yellow-400 font-orbitron">
                  <button onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })} className="mx-4">About</button>
                  <button onClick={() => document.getElementById("skills").scrollIntoView({ behavior: "smooth" })} className="mx-4">Skills</button>
                  <button onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })} className="mx-4">Projects</button>
                  <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="mx-4">Contact</button>
                  
                  {/* Resume Button */}
                  <button
                    className="mx-4 text-blue-400"
                  >
                    Resume
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* HAMBURGER BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex justify-center items-center md:hidden text-yellow-400 text-3xl mt-4 w-fit p-[2px] rounded bg-gradient-to-br 
            from-white/20 via-white/10 to-white/5 shadow-[0_4px_30px_rgba(255,255,255,0.7)]"
          >
            <CiMenuBurger />
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="flex justify-center items-center md:hidden">
            <div className="mt-4 w-fit p-[2px] rounded-2xl bg-gradient-to-br 
            from-white/20 via-white/10 to-white/5 backdrop-blur-xl 
            shadow-[0_4px_30px_rgba(255,255,255,0.7)]">
              <div className="bg-white/10 rounded-2xl px-6 py-3 grid grid-cols-2 gap-5 items-center font-orbitron text-yellow-400">
                <button onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>About</button>
                <button onClick={() => document.getElementById("skills").scrollIntoView({ behavior: "smooth" })}>Skills</button>
                <button onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}>Projects</button>
                <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Contact</button>

                {/* Resume Button */}
                <button
                  className="text-blue-400 col-span-2 text-center"
                >
                  Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="m-5 lg:h-dvh flex flex-col-reverse lg:flex-row lg:justify-between items-center gap-2">

        {/* LEFT TEXT */}
        <div className="w-full md:w-3/4 flex flex-col justify-center gap-5 text-center md:text-left">

          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-5xl md:text-7xl lg:text-9xl text-yellow-400 font-Anton">Hello, I'm</h1>
            <h1 className="text-5xl md:text-7xl lg:text-9xl text-litebeige font-Anton">JOTHIR ADITHYA</h1>
          </div>

          {/* Social Icons */}
          <div className="mt-10 flex justify-center items-center w-full text-2xl gap-4 text-white">
            <FaGithub />
            <FaLinkedin />
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end items-center w-full md:w-1/2">
          <div className="w-[350px] h-[350px] md:w-[450px] md:h-[450px] ">
            <Spline scene="https://prod.spline.design/bDS084iuKu8i4vlO/scene.splinecode" />
          </div>
        </div>
      </div>

      {/* Scroll Down Icon */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-4xl 
      flex justify-center items-center animate-bounce text-white">
        <RiScrollToBottomLine />
      </div>
    </div>
  );
};

export default Home;
