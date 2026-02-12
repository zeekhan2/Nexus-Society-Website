import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-none"
      style={{ 
        display: progress >= 100 ? "none" : "flex",
        background: "linear-gradient(180deg, #0A1628 0%, #1E3A8A 50%, #1E40AF 100%)"
      }}
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.div 
            className="relative w-20 h-20 mx-auto mb-4"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              duration: 0.8,
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
          >
            {/* Rotating border rings */}
            <motion.div
              className="absolute inset-0 rounded-xl border-2 border-purple-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-1 rounded-lg border border-purple-400/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Main logo */}
            <motion.div
              className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center glow-box"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <span className="text-4xl font-bold">N</span>
            </motion.div>
            
            {/* Particle burst effect */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-purple-400 rounded-full"
                initial={{ 
                  x: 40,
                  y: 40,
                  opacity: 1,
                  scale: 1
                }}
                animate={{ 
                  x: 40 + Math.cos((i / 8) * Math.PI * 2) * 40,
                  y: 40 + Math.sin((i / 8) * Math.PI * 2) * 40,
                  opacity: 0,
                  scale: 0
                }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.5 + i * 0.05,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
          
          {/* Company Name with creative letter-building animation */}
          <div className="text-2xl font-bold mb-2 overflow-hidden relative" style={{ height: '2.5rem' }}>
            {/* Background scan line effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ 
                duration: 1.5,
                delay: 0.6,
                ease: "easeInOut"
              }}
            />
            
            {/* Letter by letter build with creative effects */}
            {["N", "E", "X", "U", "S", " ", "S", "O", "C", "I", "E", "T", "Y"].map((char, i) => (
              <motion.span
                key={i}
                style={{ 
                  display: 'inline-block',
                  position: 'relative'
                }}
                initial={{ 
                  opacity: 0,
                  y: -30,
                  rotateX: -90,
                  scale: 0
                }}
                animate={{ 
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1
                }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.7 + i * 0.08,
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
              >
                {/* Glowing effect on each letter */}
                <motion.span
                  style={{ 
                    display: 'inline-block',
                    textShadow: '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)'
                  }}
                  animate={{
                    textShadow: [
                      '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)',
                      '0 0 30px rgba(139, 92, 246, 1), 0 0 60px rgba(139, 92, 246, 0.6)',
                      '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)'
                    ]
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.7 + i * 0.08,
                    times: [0, 0.5, 1]
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
                
                {/* Pixel assembly effect */}
                {char !== " " && (
                  <>
                    {[...Array(3)].map((_, pixelIndex) => (
                      <motion.span
                        key={pixelIndex}
                        className="absolute inset-0"
                        style={{
                          color: 'rgba(139, 92, 246, 0.6)',
                          filter: 'blur(1px)'
                        }}
                        initial={{ 
                          opacity: 0.8,
                          x: (pixelIndex - 1) * 3,
                          y: (pixelIndex - 1) * 3
                        }}
                        animate={{ 
                          opacity: 0,
                          x: 0,
                          y: 0
                        }}
                        transition={{ 
                          duration: 0.3,
                          delay: 0.7 + i * 0.08
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </>
                )}
              </motion.span>
            ))}
          </div>
          
          <motion.p 
            className="text-sm text-purple-400 font-mono mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
          >
            Engineering the Future
          </motion.p>
        </motion.div>

        <div className="w-64 h-1 bg-purple-900/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="text-purple-400 text-sm mt-4 font-mono">{progress}%</p>
      </div>
    </motion.div>
  );
}