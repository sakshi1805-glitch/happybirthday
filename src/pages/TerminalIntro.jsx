import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TerminalIntro() {
  const [lines, setLines] = useState([]);
  const navigate = useNavigate();

  const scriptLines = [
    "> anusha",
    "...",
    "> today is your birthday 💜",
    "...",
    "> so i made you this computer program 🎁",
    "...",
    "٩(◕‿◕｡)۶ ٩(◕‿◕｡)۶ ٩(◕‿◕｡)۶",
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setLines((prev) => [...prev, scriptLines[i]]);
      i++;
      if (i === scriptLines.length) {
        clearInterval(interval);
        setTimeout(() => navigate("/welcome"), 2500);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div
      style={{
        background: "radial-gradient(circle at 50% 50%, #1a0033, #0f0a1e)",
        color: "#f3e9fc",
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontFamily: "'Courier New', monospace",
        fontSize: "1.3rem",
        padding: "20px",
        textAlign: "left",
        letterSpacing: "0.5px",
      }}
    >
      <div style={{ maxWidth: "700px", width: "100%" }}>
        {lines.map((line, i) => (
          <p
            key={i}
            style={{
              margin: "10px 0",
              textShadow: "0 0 10px rgba(255,107,203,0.8)",
              color:
                i === 0
                  ? "#b388ff"
                  : i === scriptLines.length - 1
                  ? "#ffb86b"
                  : "#f3e9fc",
            }}
          >
            {line}
            {i === lines.length - 1 && <span className="blink">▋</span>}
          </p>
        ))}
      </div>

      {/* Blinking cursor effect */}
      <style>{`
        .blink {
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          from, to { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
