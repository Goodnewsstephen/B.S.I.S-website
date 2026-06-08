import { motion } from "motion/react";

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft animated gradient & bloom */}
      <div className="absolute inset-0 bg-[#F7F7F7]"></div>
      
      {/* Grid Shimmer */}
      <div 
        className="absolute inset-0 opacity-[0.04]" 
        style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-60"
          animate={{
            x: ['-100%', '100%'],
            y: ['-100%', '100%']
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Light Bloom / Abstract Shapes */}
      <motion.div
        className="absolute -top-[30%] -left-[10%] w-[60%] h-[60%] rounded-full bg-[#FF6321] opacity-[0.03] blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.03, 0.05, 0.03],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[20%] -right-[10%] w-[50%] h-[70%] rounded-full bg-blue-500 opacity-[0.02] blur-[140px]"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.02, 0.04, 0.02],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </div>
  );
}
