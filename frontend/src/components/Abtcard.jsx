import React from "react";
import { motion } from "framer-motion";

function Abtcard({ children, direction = "left" }) {
  const animation =
    direction === "left"
      ? { initial: { x: -100, opacity: 0 }, animate: { x: 0, opacity: 1 } }
      : { initial: { x: 100, opacity: 0 }, animate: { x: 0, opacity: 1 } };

  return (
    <motion.div
      className="md:w-1/2 bg-gray-800/70 border-2 border-yellow-400 h-50 rounded-2xl mx-5 flex justify-center items-center"
      initial={animation.initial}
      whileInView={animation.animate}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default Abtcard;
