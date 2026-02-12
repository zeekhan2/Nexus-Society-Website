import { motion } from "motion/react";
import { ReactNode } from "react";

interface NeonGlowProps {
  children: ReactNode;
  color?: string;
  intensity?: "low" | "medium" | "high";
  animated?: boolean;
}

export default function NeonGlowEffect({ 
  children, 
  color = "#8B5CF6", 
  intensity = "medium",
  animated = true 
}: NeonGlowProps) {
  const intensityMap = {
    low: {
      blur: 10,
      spread: 20,
      opacity: 0.3,
    },
    medium: {
      blur: 20,
      spread: 40,
      opacity: 0.5,
    },
    high: {
      blur: 30,
      spread: 60,
      opacity: 0.7,
    },
  };

  const { blur, spread, opacity } = intensityMap[intensity];

  return (
    <motion.div
      className="relative"
      animate={
        animated
          ? {
              boxShadow: [
                `0 0 ${blur}px ${color}${Math.floor(opacity * 255).toString(16)}, 0 0 ${spread}px ${color}${Math.floor(opacity * 0.5 * 255).toString(16)}`,
                `0 0 ${blur * 1.5}px ${color}${Math.floor(opacity * 255).toString(16)}, 0 0 ${spread * 1.5}px ${color}${Math.floor(opacity * 0.5 * 255).toString(16)}`,
                `0 0 ${blur}px ${color}${Math.floor(opacity * 255).toString(16)}, 0 0 ${spread}px ${color}${Math.floor(opacity * 0.5 * 255).toString(16)}`,
              ],
            }
          : {}
      }
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        boxShadow: `0 0 ${blur}px ${color}${Math.floor(opacity * 255).toString(16)}, 0 0 ${spread}px ${color}${Math.floor(opacity * 0.5 * 255).toString(16)}`,
      }}
    >
      {children}
    </motion.div>
  );
}
