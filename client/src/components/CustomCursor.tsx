import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", updatePosition);

    // Add event listeners to all clickable elements
    const clickables = document.querySelectorAll('a, button, [role="button"], input, textarea');
    clickables.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    // MutationObserver to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const newClickables = document.querySelectorAll('a, button, [role="button"], input, textarea');
          newClickables.forEach((el) => {
            el.removeEventListener("mouseenter", handleMouseEnter); // Prevent duplicates
            el.removeEventListener("mouseleave", handleMouseLeave);
            el.addEventListener("mouseenter", handleMouseEnter);
            el.addEventListener("mouseleave", handleMouseLeave);
          });
        }
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      clickables.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      observer.disconnect();
    };
  }, [isVisible]);

  if (typeof window === "undefined") return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        className={cn(
          "fixed top-0 left-0 w-4 h-4 bg-primary rounded-full pointer-events-none z-[100] mix-blend-difference transition-transform duration-100 ease-out hidden md:block",
          !isVisible && "opacity-0"
        )}
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px) scale(${isHovering ? 0.5 : 1})`,
        }}
      />
      
      {/* Trailing Ring */}
      <div
        className={cn(
          "fixed top-0 left-0 w-12 h-12 border border-primary rounded-full pointer-events-none z-[100] transition-all duration-300 ease-out hidden md:block",
          !isVisible && "opacity-0",
          isHovering && "bg-primary/20 border-transparent scale-150"
        )}
        style={{
          transform: `translate(${position.x - 24}px, ${position.y - 24}px)`,
        }}
      />
    </>
  );
}
