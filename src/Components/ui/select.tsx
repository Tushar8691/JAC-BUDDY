import React from "react";

export const Select = ({ children }: { children: React.ReactNode }) => {
  return <div className="select-wrapper">{children}</div>;
};

export const SelectTrigger = ({ children }: { children: React.ReactNode }) => (
  <div className="select-trigger">{children}</div>
);

export const SelectValue = ({ children, placeholder }: { children?: React.ReactNode; placeholder?: string }) => (
  <div className="select-value">{children ?? <span className="text-muted">{placeholder}</span>}</div>
);

export const SelectContent = ({ children }: { children: React.ReactNode }) => <div className="select-content">{children}</div>;

export const SelectItem = ({ children, value, onSelect }: { children: React.ReactNode; value?: string; onSelect?: (v?: string) => void }) => (
  <div
    data-value={value}
    className="select-item cursor-pointer"
    onClick={() => onSelect && onSelect(value)}
  >
    {children}
  </div>
);

export default Select;
