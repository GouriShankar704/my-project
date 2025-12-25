import { useRef, useState } from "react";
import profileImg from "@/assets/gourav28.jpg";

interface ProfilePhotoProps {
  src?: string;
  alt?: string;
  className?: string;
  animated?: boolean;
}

const ProfilePhoto = ({
  src = profileImg,
  alt = "Gourav - Professional Portrait",
  className = "",
  animated = true,
}: ProfilePhotoProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  return (
    <div
      className={`relative w-full max-w-sm mx-auto ${
        animated ? "animate-fade-in opacity-0" : ""
      } ${className}`}
      style={animated ? { animationDelay: "1s" } : {}}
    >
      {/* Outer glow effect */}
      <div className="absolute inset-0 rounded-3xl blur-2xl bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 animate-pulse-glow" />

      {/* Main container with gradient border */}
      <div className="relative">
        {/* Gradient border effect */}
        <div className="absolute inset-0 rounded-3xl p-1 bg-gradient-to-br from-primary via-secondary to-accent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Image container */}
        <div className="relative rounded-3xl overflow-hidden bg-card backdrop-blur-xl border border-border/20">
          {/* Placeholder blur while loading */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted-foreground/20 animate-pulse" />
          )}

          {/* Main image */}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-auto aspect-square object-cover transition-all duration-500 ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } hover:scale-105`}
            decoding="async"
          />

          {/* Soft gradient overlay for visual enhancement */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Floating animation */}
      <style>{`
        @keyframes profile-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .profile-float {
          animation: profile-float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ProfilePhoto;
