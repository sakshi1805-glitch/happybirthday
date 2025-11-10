import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();
  const [showSparkles, setShowSparkles] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => navigate("/cake"), 12000);
    return () => clearTimeout(timer);
  }, [navigate]);

  const photos = [
    "/photos/anusha1.jpeg",
    "/photos/anusha2.jpeg",
    "/photos/anusha3.jpeg",
    "/photos/anusha4.jpeg",
    "/photos/anusha5.jpeg",
    "/photos/anusha6.jpeg",
    "/photos/anusha7.jpeg",
    "/photos/anusha8.jpeg",
    "/photos/anusha9.jpeg",
    "/photos/anusha10.jpeg",
  ];

  const rotations = [-5, 3, -3, 4, -2, 5, -4, 2, -1, 3];

  // Floating hearts animation
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 4,
    size: 20 + Math.random() * 15,
  }));

  // Sparkle positions
  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
  }));

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "linear-gradient(180deg, #e5d4f7 0%, #f3e9fc 50%, #fce9fb 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "40px 16px 20px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Floating hearts background */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-100vh",
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: heart.left,
            fontSize: `${heart.size}px`,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          💜
        </motion.div>
      ))}

      {/* Sparkles */}
      <AnimatePresence>
        {showSparkles &&
          sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: sparkle.delay,
                repeat: Infinity,
                repeatDelay: 3,
              }}
              style={{
                position: "absolute",
                left: sparkle.left,
                top: sparkle.top,
                fontSize: "20px",
                pointerEvents: "none",
                zIndex: 1,
              }}
            >
              ✨
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Decorative corner elements */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          fontSize: "40px",
          opacity: 0.3,
          zIndex: 1,
        }}
      >
        🎈
      </motion.div>

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          fontSize: "40px",
          opacity: 0.3,
          zIndex: 1,
        }}
      >
        🎉
      </motion.div>

      {/* Header with enhanced animations */}
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        style={{ textAlign: "center", marginBottom: 8, zIndex: 2, position: "relative" }}
      >
        <motion.h1
          animate={{
            textShadow: [
              "0 0 20px rgba(126, 87, 194, 0.3)",
              "0 0 30px rgba(126, 87, 194, 0.5)",
              "0 0 20px rgba(126, 87, 194, 0.3)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "3rem",
            background: "linear-gradient(135deg, #7e57c2 0%, #b388ff 50%, #e1bee7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: 0,
            fontWeight: 700,
          }}
        >
          Happy Birthday, Anusha 💜
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: "1.1rem",
            color: "#6a4a8a",
            lineHeight: 1.6,
            margin: "12px auto 0",
            maxWidth: 650,
            fontWeight: 500,
          }}
        >
          From the heart that found its favorite person in you
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{
            height: "3px",
            width: "120px",
            background: "linear-gradient(90deg, transparent, #b388ff, transparent)",
            margin: "16px auto 0",
            borderRadius: "2px",
          }}
        />
      </motion.div>

      {/* Collage grid with enhanced hover effects */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: "12px",
          width: "100%",
          maxWidth: "1200px",
          flexGrow: 1,
          justifyItems: "center",
          alignItems: "center",
          zIndex: 2,
          position: "relative",
        }}
      >
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              delay: i * 0.15,
              duration: 0.6,
              type: "spring",
              bounce: 0.3,
            }}
            whileHover={{
              scale: 1.15,
              rotate: rotations[i] * 0.5,
              zIndex: 10,
              boxShadow: "0 12px 30px rgba(126, 87, 194, 0.4)",
            }}
            style={{
              transform: `rotate(${rotations[i]}deg)`,
              background: "#fff",
              width: "100%",
              maxWidth: "200px",
              height: "160px",
              borderRadius: "12px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              position: "relative",
              overflow: "hidden",
              clipPath:
                "polygon(3% 0%, 97% 1%, 100% 10%, 98% 95%, 95% 100%, 5% 99%, 0% 85%, 2% 5%)",
              cursor: "pointer",
            }}
          >
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              src={p}
              alt={`photo-${i}`}
              onError={(e) => (e.target.style.display = "none")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* Polaroid tape */}
            <div
              style={{
                position: "absolute",
                top: "-6px",
                left: "38%",
                width: "50px",
                height: "14px",
                background:
                  "repeating-linear-gradient(45deg,#d5c2f2 0 4px,#c7aef5 4px 8px)",
                opacity: 0.7,
                transform: "rotate(-4deg)",
                borderRadius: "3px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            />
            {/* Shine effect */}
            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 3,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 5,
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "50%",
                height: "100%",
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                pointerEvents: "none",
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Enhanced buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "center",
          marginTop: 12,
          zIndex: 2,
          position: "relative",
        }}
      >
        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0 8px 25px rgba(179,136,255,0.6)",
          }}
          whileTap={{ scale: 0.92 }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          onClick={() => navigate("/cake")}
          style={{
            padding: "14px 32px",
            borderRadius: "25px",
            border: "2px solid rgba(255,255,255,0.3)",
            background: "linear-gradient(135deg,#b388ff,#cba9ff,#e2baff)",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: "1rem",
            boxShadow: "0 4px 15px rgba(179,136,255,0.5)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <span style={{ position: "relative", zIndex: 1 }}>Cut the Cake 🎂</span>
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </motion.button>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0 8px 25px rgba(161,196,253,0.5)",
          }}
          whileTap={{ scale: 0.92 }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            },
          }}
          onClick={() => navigate("/memories")}
          style={{
            padding: "14px 32px",
            borderRadius: "25px",
            border: "2px solid rgba(255,255,255,0.4)",
            background: "linear-gradient(135deg,#a1c4fd,#c2e9fb)",
            color: "#2d3748",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: "1rem",
            boxShadow: "0 4px 15px rgba(161,196,253,0.4)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <span style={{ position: "relative", zIndex: 1 }}>Memories 📸</span>
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </motion.button>
      </motion.div>

      {/* Progress indicator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 12, ease: "linear" }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "4px",
          background: "linear-gradient(90deg, #b388ff, #e1bee7)",
          transformOrigin: "left",
          zIndex: 3,
        }}
      />
    </div>
  );
}