import React, { useEffect, useRef, useState } from "react";
import WAVES from "vanta/dist/vanta.waves.min";
import SkillCard from "./SkillCard.jsx";
import * as THREE from "three";
import cpp from "../assets/c++img.avif";
import js from "../assets/jsimg.png";
import rect from "../assets/reactjsimg.png";
import tailwc from "../assets/tailwindcssimg.jpg";
import ndjs from "../assets/nodejs image.webp";
import expressjsimg from "../assets/expressjsimg.png";
import oop from "../assets/oopsimg.jpg";
import dbms from "../assets/dbms.png";
import reactjs from "../assets/reactjs.jpg"
const Skills = () => {
  
  return (
    <div className="my-5">
      {/* Title */}
      <div className='flex justify-center items-center m-10'>
        <h1 className='text-yellow-400 font-orbitron text-4xl'>SKILLS</h1>
      </div>
      <div className="flex flex-col justify-center items-center  lg:flex-row lg:flex-wrap lg:justify-between gap-5 lg:gap-25">
        <SkillCard imgsrc={cpp}></SkillCard>
        <SkillCard imgsrc={js}></SkillCard>
        <SkillCard imgsrc={rect}></SkillCard>
        <SkillCard imgsrc={reactjs}></SkillCard>
        <SkillCard imgsrc={ndjs}></SkillCard>
        <SkillCard imgsrc={expressjsimg}></SkillCard>
        <SkillCard imgsrc={oop}></SkillCard>
        <SkillCard imgsrc={dbms}></SkillCard>
      </div>
      


    </div>
  );

};

export default Skills;
