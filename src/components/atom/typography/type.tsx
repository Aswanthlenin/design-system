import type { JSX } from "react";

export interface TypographyProps {
  text: string;
  tag: keyof JSX.IntrinsicElements;
  classes?: string;
  children?: React.ReactNode;
}
