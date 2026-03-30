import { motion } from "framer-motion";
import Scene from "../canvas/Scene";
export default function Hero() {
  return (
    <section  id="home" className="pt-20 min-h-screen bg-black text-white flex flex-col md:flex-row items-center px-6 md:px-10" >
      {/* Left Side */}
      <div className="w-full md:w-1/2 h-[300px] md:h-[500px] mt-10 md:mt-0">
        <motion.h1
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-6xl font-bold leading-tight mb-6"
        >
          I Build <span className="text-blue-500">Digital Systems</span> That
          Grow Income
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        >
          Web Development • Automation • Digital Products
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-4"
        >
          <button className="px-6 py-3 flex flex-col sm:flex-row gap-4 justify-center md:justify-start bg-blue-500 rounded-lg hover:bg-blue-600 transition">
            Get Started
          </button>

          <button className="px-6 py-3 flex flex-col sm:flex-row gap-4 justify-center md:justify-start bg-blue-500/80 backdrop-blur-md rounded-xl hover:bg-blue-600 transition shadow-lg shadow-blue-500/20">
            View Work
          </button>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 text-center md:text-left ">
        <Scene />
      </div>
    </section>
  );
}
