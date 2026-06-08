import { motion } from "motion/react";
import { ReactNode } from "react";

interface FloatingShapeProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function FloatingShape({ 
  children, 
  delay = 0, 
  duration = 8, 
  yOffset = 20,
  className = "" 
}: FloatingShapeProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -yOffset, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
    >
      {children}
    </motion.div>
  );
}
