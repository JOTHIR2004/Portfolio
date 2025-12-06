import React from 'react'
// import { FaGithub } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FiMail } from "react-icons/fi";
// import { RiScrollToBottomLine } from "react-icons/ri";
const Footer = () => {
  return (
    // <div className='h-50 rounded-b-2xl bg-litebeige w-full text-2xl text-blue-800 font-Anton'>
      <div className="h-50 rounded-b-2xl flex justify-center items-center w-full text-4xl gap-4 text-blue-800 font-Anton bg-litebeige">
        <div className='text-2xl text-yellow-800'>
          <h1>Or Contact Via</h1>
        </div>
        <FaLinkedin />
        <RiInstagramFill />
        <FaWhatsappSquare/>
        <BiSolidPhoneCall />
        <FiMail />
      </div>
  )
}

export default Footer