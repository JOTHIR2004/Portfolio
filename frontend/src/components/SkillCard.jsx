import { motion } from "framer-motion";
import { MdAddCircle } from "react-icons/md";

const AnimatedBottomCard = ({imgsrc}) => {
  return (
    <motion.div
      className="w-60 border-2 border-yellow-400 h-60 rounded-2xl bg-gray-800/70 px-9 py-9 flex flex-col justify-between items-center relative overflow-hidden"
      initial={{ opacity: 0, y: 75 }}       // start down
      whileInView={{ opacity: 1, y: 0 }}     // slide up
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0 }}
    >
      {/* Main white box with sliced corner */}
      <div className="w-40 h-40 rounded bg-white [clip-path:polygon(0_0,100%_0,100%_85%,85%_100%,0_100%)]">
        <img src={imgsrc}/>
      </div>

      {/* Golden icon */}
      <MdAddCircle className="text-4xl text-yellow-400 absolute bottom-4 right-4" />
    </motion.div>
  );
};

export default AnimatedBottomCard;
