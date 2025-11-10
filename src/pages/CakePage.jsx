import React, { useEffect, useState } from "react";

export default function CakePage() {
  const [showCandles, setShowCandles] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Music
  useEffect(() => {
    const music = new Audio(
      "https://cdn.pixabay.com/download/audio/2022/10/25/audio_4f10a0b2f4.mp3?filename=birthday-calm-piano-ambient-124293.mp3"
    );
    music.volume = 0.5;
    music.loop = true;
    music.play().catch(() => {});
    return () => music.pause();
  }, []);

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Stage transitions
  useEffect(() => {
    setTimeout(() => setShowCandles(true), 1500);
    setTimeout(() => setShowConfetti(true), 4000);
    setTimeout(() => setShowMessage(true), 6500);
  }, []);

  const blowCandles = (e) => {
    e.stopPropagation();
    if (!candlesBlown) {
      setCandlesBlown(true);
      setTimeout(() => setShowConfetti(true), 300);
    }
  };

  return (
  <div
    style={{
      height: "100vh",
      width: "100%",
      background: "radial-gradient(circle at 50% 20%, #f3e9fc, #e5d4f7, #b388ff)",
      overflow: "hidden",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "0 20px",
    }}
  >
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Poppins:wght@400;600;700&display=swap');

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes title-glow {
          0%, 100% { text-shadow: 0 0 25px rgba(179,136,255,0.9), 0 0 50px rgba(255,107,203,0.5); }
          50% { text-shadow: 0 0 35px rgba(255,107,203,0.9), 0 0 60px rgba(179,136,255,0.5); }
        }

        @media (max-width: 768px) {
          .cake-wrapper {
            transform: scale(0.85);
            margin-top: 10px;
          }

          .message-section {
            margin-top: 40px;
          }
        }

        @media (max-width: 480px) {
          .cake-wrapper {
            transform: scale(0.75);
            margin-top: 5px;
          }

          .message-section {
            margin-top: 30px;
          }
        }
      `}
    </style>

    {/* Floating background sparkles */}
    {[...Array(40)].map((_, i) => {
      const emoji = ["💜", "✨", "🎉", "🎂", "🎈", "🌸", "💖", "⭐"][Math.floor(Math.random() * 8)];
      const duration = 8 + Math.random() * 6;
      const delay = Math.random() * 4;
      const startX = Math.random() * 100;
      const endX = Math.random() * 100;

      return (
        <div
          key={i}
          style={{
            position: "absolute",
            fontSize: `${16 + Math.random() * 28}px`,
            zIndex: 1,
            animation: `sparkle-${i} ${duration}s linear ${delay}s infinite`,
            opacity: 0,
          }}
        >
          <style>
            {`
              @keyframes sparkle-${i} {
                0% { top: 110vh; left: ${startX}%; opacity: 0; transform: rotate(0deg) scale(1); }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { top: -10vh; left: ${endX}%; opacity: 0; transform: rotate(360deg) scale(1.2); }
              }
            `}
          </style>
          {emoji}
        </div>
      );
    })}

    {/* Title Animation */}
    <div
      style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: "clamp(1.8rem, 5vw, 3.2rem)",
        color: "#fff",
        marginBottom: "30px",
        zIndex: 5,
        textAlign: "center",
        animation: "title-glow 3s ease-in-out infinite, float 3s ease-in-out infinite",
        opacity: showMessage ? 1 : 0,
        transitionDuration: "1.2s",
      }}
    >
      Happy 24th Birthday, Anusha 💜
    </div>

    {/* Cake Container */}
    <div
      className="cake-wrapper"
      style={{
        position: "relative",
        zIndex: 3,
        transform: `translateX(${mousePos.x * 0.3}px) translateY(${mousePos.y * 0.3}px)`,
        transition: "transform 0.3s ease-out, opacity 1.2s",
        opacity: showMessage ? 1 : 0,
        marginTop: "40px", // 👈 this moved the cake slightly down
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}
    >
      {/* Cake */}
      <div
        style={{
          position: "relative",
          width: "280px",
          height: "200px",
          borderRadius: "16px",
          background: "linear-gradient(180deg, #ffb3c6, #ff8fab, #ff6b9d)",
          boxShadow: "0 15px 50px rgba(255,107,157,0.5), 0 5px 15px rgba(0,0,0,0.2)",
        }}
      >
        {/* Frosting */}
        <div
          style={{
            position: "absolute",
            top: "-22px",
            width: "100%",
            height: "35px",
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
            background: "linear-gradient(180deg, #fff1a8 0%, #ffe5ec 100%)",
            animation: "float 3s ease-in-out infinite",
          }}
        />

        {/* Candles */}
        {showCandles &&
          [0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "-60px",
                left: `${60 + i * 38}px`,
                width: "14px",
                height: "45px",
                borderRadius: "7px",
                background: ["#ff6bcb", "#ffd86b", "#6bc1ff", "#ffb3c6", "#9be15d"][i],
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              }}
            >
              {!candlesBlown && (
                <div
                  style={{
                    width: "24px",
                    height: "28px",
                    background:
                      "radial-gradient(circle, #fffacd 0%, #ffeb3b 30%, #ff9800 60%, transparent 100%)",
                    position: "absolute",
                    top: "-26px",
                    left: "-5px",
                    borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                    boxShadow: "0 0 15px rgba(255,235,59,0.8)",
                  }}
                />
              )}
            </div>
          ))}
      </div>

      {/* Blow Candles Button */}
      {showCandles && !candlesBlown && (
        <button
          onClick={blowCandles}
          style={{
            marginTop: "45px",
            padding: "14px 36px",
            fontSize: "1.1rem",
            background: "linear-gradient(135deg, #b388ff, #ff6bcb)",
            border: "none",
            borderRadius: "30px",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "700",
            boxShadow: "0 8px 25px rgba(179,136,255,0.5)",
          }}
        >
          🎂 Blow the candles!
        </button>
      )}
    </div>

    {/* Message Section */}
    {showMessage && (
      <div
        className="message-section"
        style={{
          marginTop: "50px",
          textAlign: "center",
          zIndex: 5,
        }}
      >
        <h2
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
            fontWeight: 700,
            color: "#fff",
            fontFamily: "'Poppins', sans-serif",
            animation: "float 3s ease-in-out infinite",
          }}
        >
          ✨ 24 looks absolutely beautiful on you, Anusha ✨
        </h2>

        <button
          onClick={() => (window.location.href = "/message")}
          style={{
            marginTop: "35px",
            padding: "14px 36px",
            fontSize: "1.1rem",
            background: "linear-gradient(135deg, #b388ff, #ff6bcb)",
            border: "none",
            borderRadius: "25px",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "700",
            boxShadow: "0 8px 25px rgba(179,136,255,0.5)",
          }}
        >
          💌 Go to Message Page
        </button>
      </div>
    )}
  </div>
);
}
