import type { ReactNode } from "react";

export function Hatnote({ children }: { children: ReactNode }) {
  return (
    <div className="hatnote my-3" role="note">
      {children}
    </div>
  );
}
