"use client";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 0,
  scale = 1,
}) {
  void delay;
  void y;
  void scale;
  return <div className={className}>{children}</div>;
}
