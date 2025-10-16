import { useEffect, useState } from "react";

type WeatherType = "sunny" | "partly-cloudy" | "cloudy" | "rainy" | "thunderstorm";

interface WeatherBackgroundProps {
  weather: WeatherType;
}

export const WeatherBackground = ({ weather }: WeatherBackgroundProps) => {
  const [lightning, setLightning] = useState(false);

  useEffect(() => {
    // Disable lightning flashes to prevent background flashing
    if (weather === "thunderstorm") {
      setLightning(false);
    }
  }, [weather]);

  const getBackgroundGradient = () => {
    switch (weather) {
      case "sunny":
        return "linear-gradient(to bottom, #87CEEB 0%, #B0E5FC 40%, #FFE5B4 75%, #F5DEB3 100%)";
      case "partly-cloudy":
        return "linear-gradient(to bottom, #87CEEB 0%, #B0C4DE 50%, #87CEEB 100%)";
      case "cloudy":
        return "linear-gradient(to bottom, #708090 0%, #778899 50%, #696969 100%)";
      case "rainy":
        return "linear-gradient(to bottom, #2C3E50 0%, #34495E 50%, #2C3E50 100%)";
      case "thunderstorm":
        return "linear-gradient(to bottom, #3d1a0f 0%, #5c2e1a 25%, #6b3a1e 50%, #4a2415 75%, #2d1410 100%)";
      default:
        return "linear-gradient(to bottom, #87CEEB 0%, #87CEEB 100%)";
    }
  };

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Sky gradient */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{ background: getBackgroundGradient() }}
      />

      {/* Lightning flash */}
      {/* Lightning flash disabled */}

      {/* Clouds */}
      {(weather === "sunny" || weather === "partly-cloudy" || weather === "cloudy" || weather === "rainy" || weather === "thunderstorm") && (
        <>
          <div className="cloud cloud-1" />
          <div className="cloud cloud-2" />
          <div className="cloud cloud-3" />
          <div className="cloud cloud-4" />
        </>
      )}

      {/* Rain */}
      {weather === "rainy" && (
        <div className="rain-container">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="rain-drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.5 + Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Fire Effects - Ashes and Sparks */}
      {weather === "thunderstorm" && (
        <>
          {/* Falling Ashes */}
          <div className="ash-container">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="ash-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${4 + Math.random() * 3}s`,
                }}
              />
            ))}
          </div>

          {/* Rising Sparks */}
          <div className="spark-container">
            {Array.from({ length: 30 }).map((_, i) => {
              const fromSide = Math.random() > 0.3; // 70% from sides, 30% from bottom
              const leftPosition = fromSide 
                ? (Math.random() > 0.5 ? Math.random() * 15 : 85 + Math.random() * 15)
                : Math.random() * 100;
              return (
                <div
                  key={i}
                  className="spark-particle"
                  style={{
                    left: `${leftPosition}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${1 + Math.random() * 1.5}s`,
                  }}
                />
              );
            })}
          </div>

          {/* Small Flames */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const size = 20 + Math.random() * 30; // varied sizes 20-50px
            const isEdge = i < 6; // first 6 are on edges
            return (
              <div
                key={i}
                className="flame"
                style={{
                  left: isEdge 
                    ? `${i % 2 === 0 ? Math.random() * 20 : 80 + Math.random() * 20}%`
                    : `${20 + Math.random() * 60}%`,
                  bottom: `${Math.random() * 35}%`,
                  width: `${size}px`,
                  height: `${size * 1.3}px`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${0.4 + Math.random() * 0.3}s`,
                }}
              />
            );
          })}
        </>
      )}

      {/* Sun */}
      {weather === "sunny" && (
        <div className="absolute top-20 right-20 w-32 h-32">
          <div className="absolute inset-0 rounded-full bg-yellow-300 opacity-90" />
          <div className="absolute inset-0 rounded-full bg-yellow-200 opacity-40 blur-2xl scale-150" />
        </div>
      )}

      {/* Beach waves for sunny weather */}
      {weather === "sunny" && (
        <>
          <div className="wave wave-1" />
          <div className="wave wave-2" />
          <div className="wave wave-3" />
        </>
      )}

      <style>{`
        .cloud {
          position: absolute;
          background: ${weather === "thunderstorm" ? "rgba(40, 30, 25, 0.5)" : "rgba(255, 255, 255, 0.8)"};
          border-radius: 100px;
          animation: float 20s infinite ease-in-out;
        }

        .cloud::before,
        .cloud::after {
          content: "";
          position: absolute;
          background: ${weather === "thunderstorm" ? "rgba(40, 30, 25, 0.5)" : "rgba(255, 255, 255, 0.8)"};
          border-radius: 100px;
        }

        .cloud-1 {
          width: 200px;
          height: 60px;
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .cloud-1::before {
          width: 100px;
          height: 100px;
          top: -50px;
          left: 10px;
        }

        .cloud-1::after {
          width: 120px;
          height: 120px;
          top: -60px;
          right: 10px;
        }

        .cloud-2 {
          width: 180px;
          height: 50px;
          top: 20%;
          right: 15%;
          animation-delay: -5s;
        }

        .cloud-2::before {
          width: 90px;
          height: 90px;
          top: -40px;
          left: 15px;
        }

        .cloud-2::after {
          width: 100px;
          height: 100px;
          top: -50px;
          right: 15px;
        }

        .cloud-3 {
          width: 220px;
          height: 70px;
          top: 40%;
          left: 20%;
          animation-delay: -10s;
        }

        .cloud-3::before {
          width: 110px;
          height: 110px;
          top: -55px;
          left: 20px;
        }

        .cloud-3::after {
          width: 130px;
          height: 130px;
          top: -65px;
          right: 20px;
        }

        .cloud-4 {
          width: 160px;
          height: 55px;
          top: 60%;
          right: 25%;
          animation-delay: -15s;
        }

        .cloud-4::before {
          width: 80px;
          height: 80px;
          top: -35px;
          left: 12px;
        }

        .cloud-4::after {
          width: 90px;
          height: 90px;
          top: -45px;
          right: 12px;
        }

        @keyframes float {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(100px) translateY(-20px);
          }
        }

        .rain-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .rain-drop {
          position: absolute;
          width: 2px;
          height: 20px;
          background: linear-gradient(to bottom, rgba(174, 194, 224, 0.8), rgba(174, 194, 224, 0.2));
          animation: fall linear infinite;
        }

        @keyframes fall {
          0% {
            top: -10%;
            opacity: 1;
          }
          100% {
            top: 110%;
            opacity: 0.5;
          }
        }

        .ash-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .ash-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(200, 200, 200, 0.7);
          border-radius: 50%;
          animation: ashFall linear infinite;
          filter: blur(1px);
        }

        @keyframes ashFall {
          0% {
            top: -5%;
            opacity: 0;
            transform: translateX(0) rotate(0deg);
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            top: 105%;
            opacity: 0;
            transform: translateX(30px) rotate(360deg);
          }
        }

        .spark-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .spark-particle {
          position: absolute;
          bottom: -5%;
          width: 2px;
          height: 8px;
          background: linear-gradient(to top, rgba(255, 140, 0, 1), rgba(255, 215, 0, 0.8), rgba(255, 255, 0, 0));
          animation: sparkRise linear infinite;
          filter: blur(0.5px);
        }

        @keyframes sparkRise {
          0% {
            bottom: -5%;
            opacity: 1;
            transform: translateX(0) translateY(0);
          }
          100% {
            bottom: 110%;
            opacity: 0;
            transform: translateX(${Math.random() > 0.5 ? '' : '-'}${10 + Math.random() * 20}px) translateY(-50px);
          }
        }

        .flame {
          position: absolute;
          background: radial-gradient(ellipse at 50% 70%, 
            rgba(255, 200, 50, 0.4) 0%,
            rgba(255, 120, 30, 0.35) 20%,
            rgba(255, 80, 20, 0.25) 40%,
            rgba(200, 60, 20, 0.15) 60%,
            transparent 80%);
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          animation: flicker ease-in-out infinite alternate;
          filter: blur(3px);
        }

        @keyframes flicker {
          0% {
            transform: scaleY(1) scaleX(1) rotate(-2deg);
            opacity: 0.6;
          }
          33% {
            transform: scaleY(1.15) scaleX(0.9) rotate(1deg);
            opacity: 0.8;
          }
          66% {
            transform: scaleY(0.95) scaleX(1.1) rotate(-1deg);
            opacity: 0.7;
          }
          100% {
            transform: scaleY(1.05) scaleX(0.95) rotate(2deg);
            opacity: 0.5;
          }
        }

        .wave {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100px;
          background: rgba(100, 180, 200, 0.25);
          border-radius: 50% 50% 0 0;
          animation: wave 12s ease-in-out infinite;
        }

        .wave-1 {
          animation-delay: 0s;
          opacity: 0.3;
        }

        .wave-2 {
          animation-delay: -4s;
          opacity: 0.2;
          height: 120px;
        }

        .wave-3 {
          animation-delay: -8s;
          opacity: 0.15;
          height: 140px;
        }

        @keyframes wave {
          0%, 100% {
            transform: translateX(0) scaleY(1);
          }
          50% {
            transform: translateX(-15%) scaleY(1.1);
          }
        }
      `}</style>
    </div>
  );
};
