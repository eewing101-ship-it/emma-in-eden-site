import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-2xl px-5 sm:px-6 ${className}`.trim()}>
      {children}
    </div>
  );
}
