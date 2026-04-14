import type { ReactNode } from "react";

type Props = { children: ReactNode };

export const Card = ({ children }: Props) => (
  <>
    <h1>Card header</h1>
    {children}
  </>
);
