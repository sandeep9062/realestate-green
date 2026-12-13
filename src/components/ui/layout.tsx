import React, { Ref, ForwardedRef } from "react";

export interface ContainerProps {
  className?: string;
  children?: React.ReactNode;
}

export const Container = React.forwardRef<HTMLElement, ContainerProps>(({
  className,
  children,
}, ref) => {
  return (
    <main
      className={className ?? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"}
      ref={ref}
    >
      {children}
    </main>
  );
});

Container.displayName = "Container";