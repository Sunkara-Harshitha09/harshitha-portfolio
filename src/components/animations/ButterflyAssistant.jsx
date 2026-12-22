
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  type:
    i % 5 === 0 ? "heart" :
    i % 3 === 0 ? "sparkle" : "butterfly",
  delay: (i % 10) * 0.045,
  duration: 2.2 + (i % 4) * 0.15,
  offset: (i - 14) * 11,
  size: 10 + (i % 4) * 3,
}));

export default function ButterflyAssistant() {
  const [effectId, setEffectId] = useState(0);

  useEffect(() => {
    let timeout;

    const handleClick = () => {
      setEffectId((previous) => previous + 1);

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setEffectId((previous) => previous + 1);
      }, 2600);
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {effectId > 0 && (
          <motion.div
            key={effectId}
            className="section-magic-layer"
            aria-hidden="true"
          >
            {particles.map((particle) => {
              const symbol =
                particle.type === "heart" ? "♡" :
                particle.type === "sparkle" ? "✧" : "🦋";

              return (
                <motion.span
                  key={`${effectId}-${particle.id}`}
                  className={`section-magic-item ${particle.type}`}
                  initial={{
                    x: "-10vw",
                    y: `calc(50vh + ${particle.offset}px)`,
                    opacity: 0,
                    scale: 0.3,
                    rotate: 0,
                  }}
                  animate={{
                    x: [
                      "-10vw",
                      "15vw",
                      "35vw",
                      "55vw",
                      "75vw",
                      "110vw",
                    ],
                    y: [
                      `calc(50vh + ${particle.offset}px)`,
                      `calc(50vh + ${particle.offset - 100}px)`,
                      `calc(50vh + ${particle.offset + 65}px)`,
                      `calc(50vh + ${particle.offset - 90}px)`,
                      `calc(50vh + ${particle.offset + 55}px)`,
                      `calc(50vh + ${particle.offset}px)`,
                    ],
                    opacity: [0, 1, 1, 1, 0.8, 0],
                    scale: [0.3, 1, 1.15, 0.9, 1, 0.2],
                    rotate: [0, 45, -45, 60, -30, 0],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    ease: "easeInOut",
                    times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  }}
                  style={{ fontSize: particle.size }}
                >
                  {symbol}
                </motion.span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="butterfly-assistant" aria-hidden="true">
        <motion.div
          className="butterfly-trigger"
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="butterfly-wing">🦋</span>
          <span className="butterfly-sparkle sparkle-a">✦</span>
          <span className="butterfly-sparkle sparkle-b">✧</span>
        </motion.div>
      </div>
    </>
  );
}
