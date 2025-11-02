import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = ({ className = "", ...props }: InputProps) => {
  return <input className={`input px-3 py-2 rounded-md border border-border ${className}`} {...props} />;
};

export default Input;
