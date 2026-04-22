"use client";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { PropsWithChildren } from "react";
import { type ProductInterface } from "@/types/type";
import Image from "next/image";
import Link from "next/link";

interface TiltCardProps extends PropsWithChildren {
  className?: string;
  data: ProductInterface;
}

const TiltCard = ({ children, className, data }: TiltCardProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.3, 0.3], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.3, 0.3], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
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
    <Link href={`/products/${data.id}`} className="contents">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className={`${className} group relative cursor-pointer overflow-hidden bg-slate-800`}
      >
        <Image
          src={data.imageUrl[0]}
          alt={data.name}
          fill
          unoptimized
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain bg-white"
          priority={data.id === "1"}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div
          style={{ transform: "translateZ(50px)" }}
          className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0"
        >
          <h3 className="text-2xl font-bold text-white mb-1">{data.name}</h3>
          <p className="text-blue-200 text-sm font-medium">{data.price} zł</p>

          {children}
        </div>
      </motion.div>
    </Link>
  );
};

export default TiltCard;
