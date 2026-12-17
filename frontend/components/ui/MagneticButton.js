"use client";

import { useRef } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
import { twMerge } from "tailwind-merge";

export default function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  as = "button",
  onClick,
  href,
  target,
  rel,
  type = "button",
  ...props
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = (clientX - centerX) * strength;
    const distanceY = (clientY - centerY) * strength;

    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = motion[as] || motion.button;

  const componentProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: shouldReduceMotion ? {} : { x, y },
    className: twMerge(
      "relative inline-flex items-center justify-center transition-colors duration-200",
      className
    ),
    ...(as === "button" ? { type, onClick } : {}),
    ...(as === "a" ? { href, target, rel, onClick } : {}),
    ...props,
  };

  return <Component {...componentProps}>{children}</Component>;
}
