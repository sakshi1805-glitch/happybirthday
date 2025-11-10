import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
const isMobile = window.innerWidth < 600;
const isTablet = window.innerWidth >= 600 && window.innerWidth < 1024;

export default function MemoriesPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [currentSet, setCurrentSet] = useState(0);

  const photos = [
    "/photos/mem1.jpeg",
    "/photos/mem2.jpeg",
    "/photos/mem3.jpeg",
    "/photos/mem4.jpeg",
    "/photos/mem5.jpeg",
    "/photos/mem6.jpeg",
    "/photos/mem7.jpeg",
    "/photos/mem8.jpeg",
    "/photos/mem9.jpeg",
    "/photos/mem10.jpeg",
    "/photos/mem11.jpeg",
    "/photos/mem12.jpeg",
    "/photos/mem13.jpeg",
    "/photos/mem14.jpeg",
    "/photos/mem15.jpeg",
    "/photos/mem16.jpeg",
    "/photos/mem17.jpeg",
    "/photos/mem18.jpeg",
    "/photos/mem19.jpeg",
    "/photos/mem20.jpeg",
    "/photos/mem21.jpeg",
    "/photos/mem22.jpeg",
    "/photos/mem23.jpeg",
    "/photos/mem24.jpeg",
  ];

  const sets = [
    photos.slice(0, 5),
    photos.slice(5, 10),
    photos.slice(10, 15),
    photos.slice(15, 20),
    photos.slice(20, 24),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSet((prev) => (prev + 1) % sets.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const heartEmojis = ["💜", "💕", "💗", "✨", "🌸", "🦋", "🎀", "⭐"];

  const sparkles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 3,
    emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
  }));

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background:
          "linear-gradient(180deg,#e5d4f7 0%,#f3e9fc 30%,#fce9fb 70%,#ffe9f5 100%)",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "10px 0",
      }}
    >
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          initial={{ scale: 0, opacity: 0, rotate: 0 }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatDelay: 2,
          }}
          style={{
            position: "absolute",
            left: sparkle.left,
            top: sparkle.top,
            fontSize: "24px",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          {sparkle.emoji}
        </motion.div>
      ))}

      {/* Floating hearts */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          initial={{ y: "100vh", x: `${Math.random() * 100}%`, opacity: 0 }}
          animate={{
            y: "-20vh",
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: i * 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            fontSize: "30px",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          💜
        </motion.div>
      ))}

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: "center",
          zIndex: 3,
          marginBottom: "10px",
        }}
      >
        <motion.h1
          animate={{
            textShadow: [
              "0 0 15px rgba(179,136,255,0.5)",
              "0 0 30px rgba(179,136,255,0.8)",
              "0 0 15px rgba(179,136,255,0.5)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            fontSize: "2rem",
            fontWeight: "800",
            background: "linear-gradient(135deg,#b388ff,#e91e63,#ff69b4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          Too Cute to forget 💜✨
        </motion.h1>
      </motion.div>

      {/* Two Rows Filling Page */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
          alignItems: "center",
          zIndex: 2,
          position: "relative",
        }}
      >
        {[0, 1].map((rowIndex) => {
          const rowPhotos =
            sets[(currentSet + rowIndex) % sets.length]; // show 2 sets at once
          return (
            <motion.div
              key={rowIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "25px",
                flexWrap: "nowrap",
              }}
            >
              {rowPhotos.map((p, j) => (
                <motion.div
                  key={`${rowIndex}-${j}`}
                  whileHover={{
                    scale: 1.12,
                    rotate: Math.random() > 0.5 ? 3 : -3,
                    zIndex: 10,
                  }}
                  onHoverStart={() => setHoveredIndex(`${rowIndex}-${j}`)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  onClick={() =>
                    setSelectedPhoto({ src: p, index: `${rowIndex}-${j}` })
                  }
                  style={{
                    flex: `0 0 ${isMobile ? "45%" : isTablet ? "180px" : "250px"}`,
height: isMobile ? "180px" : isTablet ? "200px" : "240px",

                    borderRadius: "22px",
                    overflow: "hidden",
                    boxShadow:
                      hoveredIndex === `${rowIndex}-${j}`
                        ? "0 14px 45px rgba(179,136,255,0.7)"
                        : "0 8px 25px rgba(0,0,0,0.25)",
                    background: "#fff",
                    cursor: "pointer",
                    position: "relative",
                    border: "4px solid transparent",
                    transition: "border 0.3s ease",
                  }}
                >
                  <img
                    src={p}
                    alt={`mem-${rowIndex}-${j}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  {hoveredIndex === `${rowIndex}-${j}` && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background:
                          "linear-gradient(to top, rgba(179,136,255,0.7), transparent)",
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "center",
                        padding: "15px",
                        pointerEvents: "none",
                      }}
                    >
                      <span style={{ fontSize: "26px" }}>💜</span>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 100,
              cursor: "pointer",
              padding: "20px",
            }}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: "90%",
                maxHeight: "90%",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(179,136,255,0.5)",
                border: "6px solid #fff",
                position: "relative",
              }}
            >
              <img
                src={selectedPhoto.src}
                alt="Selected memory"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  maxHeight: "85vh",
                }}
              />
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(179,136,255,0.95)",
                  padding: "10px 25px",
                  borderRadius: "25px",
                  color: "#fff",
                  fontWeight: "700",
                  fontSize: "0.9rem",
                }}
              >
                Click anywhere to close ✨
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
