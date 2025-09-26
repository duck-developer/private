import type { ReactNode } from "react";

interface PrivateProps {
  children: ReactNode;
}

export const Private = ({ children }: PrivateProps) => {
  return <> {children}</>;
};
