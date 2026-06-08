import { motion } from "motion/react";

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft atmospheric background */}
      <div className="absolute inset-0 bg-[#fbfbfb]"></div>
      
      {/* Elegant minimal grid */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
          backgroundSize: '3rem 3rem'
        }}
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-80"
          animate={{
            x: ['-100%', '100%'],
            y: ['-100%', '100%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Ambient Lighting Blooms - Deep and Elegant */}
      <motion.div
        className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#e61e25] opacity-[0.04] blur-[150px]"
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.03, 0.06, 0.03],
          x: [0, 40, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] -right-[15%] w-[60%] h-[60%] rounded-full bg-blue-600 opacity-[0.03] blur-[180px]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.02, 0.05, 0.02],
          y: [0, -50, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}
