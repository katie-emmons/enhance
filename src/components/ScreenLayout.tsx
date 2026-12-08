import type { ReactNode } from "react";
import Header from "./Header";

type ScreenLayoutProps = {
  children: ReactNode;
};

function ScreenLayout({ children }: ScreenLayoutProps) {
  return (
    <main className="screen-layout">
      <Header />
      <div className="screen-content">
        {children}
      </div>
    </main>
  );
}

export default ScreenLayout;
