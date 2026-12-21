import React from "react";
import { cn } from "@/lib/utils";

interface ShivshahiLogoProps {
  className?: string;
  size?: number;
  alt?: string;
}

export function ShivshahiLogo({
  className,
  size = 44,
  alt = "Shivshahi Sahakari Patpedhi Maryadit, Mumbai",
}: ShivshahiLogoProps) {
  return (
    <img
      src="/images/shivshahi-logo.svg"
      alt={alt}
      width={size}
      height={size}
      className={cn("object-contain select-none shrink-0", className)}
      draggable={false}
    />
  );
}
