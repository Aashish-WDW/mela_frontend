"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
}

export default function Skeleton({ 
  className = "", 
  width = "100%", 
  height = "20px",
  borderRadius = "12px"
}: SkeletonProps) {
  return (
    <div 
      className={`relative overflow-hidden bg-black/[0.04] ${className}`}
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width, 
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius
      }}
    >
      <motion.div
        animate={{
          x: ["-100%", "100%"]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        style={{ width: "50%" }}
      />
    </div>
  );
}

// Preset variants for common UI elements
export const SkeletonCircle = ({ size = 40, className = "" }: { size?: number, className?: string }) => (
  <Skeleton width={size} height={size} borderRadius="50%" className={className} />
);

export const SkeletonText = ({ lines = 1, className = "" }: { lines?: number, className?: string }) => (
  <div className={`space-y-2 ${className}`}>
    {[...Array(lines)].map((_, i) => (
      <Skeleton 
        key={i} 
        width={i === lines - 1 && lines > 1 ? "60%" : "100%"} 
        height={10} 
        borderRadius={4} 
      />
    ))}
  </div>
);

export const SkeletonCard = ({ className = "" }: { className?: string }) => (
  <div className={`p-8 rounded-[32px] border border-black/5 bg-white space-y-6 ${className}`}>
    <div className="flex items-center justify-between">
      <Skeleton width={48} height={48} borderRadius={16} />
      <Skeleton width={32} height={32} borderRadius="50%" />
    </div>
    <div className="space-y-2">
      <Skeleton width="40%" height={12} />
      <Skeleton width="100%" height={32} />
    </div>
    <div className="flex items-center gap-2">
      <SkeletonCircle size={6} />
      <Skeleton width="60%" height={10} />
    </div>
  </div>
);
