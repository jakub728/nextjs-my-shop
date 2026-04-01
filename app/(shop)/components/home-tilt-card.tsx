"use client";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { PropsWithChildren } from "react";

interface TiltCardProps extends PropsWithChildren {
  className?: string;
}

const TiltCard = ({ children, className }: TiltCardProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Mapowanie pozycji myszki na stopnie obrotu
  // -0.5 do 0.5 (procentowo) -> -10 do 10 stopni
  const rotateX = useTransform(mouseYSpring, [-0.3, 0.3], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.3, 0.3], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Obliczanie pozycji myszki względem środka (od -0.5 do 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={`${className} cursor-pointer transition-shadow duration-300`}
    >
      <div style={{ transform: "translateZ(20px)" }}>{children}</div>
    </motion.div>
  );
};

export default TiltCard;
