import React from "react";

interface SliderProps {
  value?: number[];
  onValueChange?: (v: number[]) => void;
  max?: number;
  step?: number;
  className?: string;
}

export const Slider = ({ value = [0], onValueChange, max = 100, step = 1, className = "" }: SliderProps) => {
  const current = value[0] ?? 0;
  return (
    <input
      type="range"
      min={0}
      max={max}
      step={step}
      value={current}
      className={`w-full ${className}`}
      onChange={(e) => onValueChange && onValueChange([Number(e.target.value)])}
    />
  );
};

export default Slider;
