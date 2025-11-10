import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function MessagePage() {
  const navigate = useNavigate();
  const [displayedText, setDisplayedText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);

  const messageLines = [
    "booting friendship.exe...",
    "connecting to: Anusha (my_best_girl_since_2020) 💜",
    "connection: strong, slightly chaotic, forever stable ✅",
    "",
    "Hey Anusha 💜",
    "",
    "We met back in 2020 — just two random college kids trying to figure life out —",
    "and somehow ended up being each other’s favorite people.",
    "Who knew that a simple “hi” would turn into years of laughter, deep talks,",
    "late-night rants, random tears, and way too many inside jokes no one else would ever get 😭",
    "",
    "You’ve seen me at my calmest and at my absolute “I’m losing it” moments,",
    "and you never judged — you just stayed. Always.",
    "You’re that person I can talk to about literally anything",
    "and somehow, you just get it.",
    "You’re my chaos partner, my safe space, my constant reminder",
    "that friendships can be magic too. ✨",
    "",
    "running birthday_protocol(24)... 🎂",
    "sending love_packets();",
    "deploying confetti_rain(); 🎉",
    "",
    "💜 Happy 24th Birthday, Anusha 💜",
    "",
    "You’re more than my best friend — you’re my person.",
    "My chosen sister. My home in human form.",
    "Thank you for being you — loud, loving, dramatic, hilarious,",
    "and completely irreplaceable. I LOVE YOU",
    "",
    "Here’s to another year of dumb decisions, emotional breakdowns,",
    "unfiltered laughter, and memories we’ll never stop talking about.",
    "",
    "system message: friendship.exe still running perfectly — no bugs detected 💜",
  ];

  useEffect(() => {
    if (lineIndex < messageLines.length) {
      const currentLine = messageLines[lineIndex];
      if (charIndex < currentLine.length) {
        const timeout = setTimeout(() => {
          setDisplayedText((prev) => prev + currentLine[charIndex]);
          setCharIndex(charIndex + 1);
        }, 40); // typing speed
        return () => clearTimeout(timeout);
      } else {
        setDisplayedText((prev) => prev + "\n");
        setCharIndex(0);
        setLineIndex(lineIndex + 1);
      }
    } else {
      setTimeout(() => setShowButton(true), 1000);
    }
  }, [charIndex, lineIndex]);

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at 50% 50%, #0a0014, #1a0033, #000)",
        color: "#b388ff",
        fontFamily: "'Source Code Pro', monospace",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;600&display=swap');

          @keyframes blink {
            0%, 50% { opacity: 1; }
            50.01%, 100% { opacity: 0; }
          }
        `}
      </style>

      {/* Floating 💜 hearts */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["100vh", "-10vh"],
            opacity: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            fontSize: `${16 + Math.random() * 20}px`,
            color: ["#ff6bcb", "#b388ff", "#ffb6f9"][i % 3],
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          💜
        </motion.div>
      ))}

      {/* Terminal window */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "10px",
          width: "90%",
          maxWidth: "950px",
          height: "80%",
          padding: "25px 30px",
          boxShadow: "0 0 40px rgba(179,136,255,0.2)",
          overflowY: "auto",
          zIndex: 2,
        }}
      >
        {/* Terminal top bar */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#ff5f56",
              marginRight: "8px",
            }}
          />
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#ffbd2e",
              marginRight: "8px",
            }}
          />
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#27c93f",
            }}
          />
          <span style={{ marginLeft: "10px", color: "#aaa", fontSize: "0.9rem" }}>
            terminal — friendship_connection.log
          </span>
        </div>

        {/* Terminal content */}
        <pre
          style={{
            textAlign: "left",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            color: "#e6dbff",
          }}
        >
          {displayedText}
          <span
            style={{
              animation: "blink 1s infinite",
              color: "#ffb6f9",
            }}
          >
            ▊
          </span>
        </pre>
      </div>

      {/* Button to Memories Page */}
      {showButton && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 30px rgba(179,136,255,0.7)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/memories")}
          style={{
            marginTop: "30px",
            padding: "14px 38px",
            border: "none",
            borderRadius: "25px",
            background: "linear-gradient(135deg, #b388ff, #ff6bcb)",
            color: "#fff",
            fontWeight: "700",
            fontSize: "1.05rem",
            cursor: "pointer",
            boxShadow: "0 0 25px rgba(179,136,255,0.4)",
            zIndex: 5,
          }}
        >
          💫 Go to Memories Page 💜
        </motion.button>
      )}
    </div>
  );
}
