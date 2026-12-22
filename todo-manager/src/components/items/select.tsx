import type React from "react";

interface selectProps{
    name?: string;
    className?: string;
    children: React.ReactNode
    value: string
    onChange?: (e:React.ChangeEvent<HTMLSelectElement>) => void
}

export default function Select({ className, name, children, value, onChange}: selectProps) {

  return (
    <select className={className} name={name} value={value} onChange={onChange}>
      {children}
    </select>
  );
};