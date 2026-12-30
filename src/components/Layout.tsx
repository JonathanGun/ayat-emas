import * as React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <main className="relative min-h-screen min-h-svh font-serif text-[#fff8e7]">
      {/* Fixed to the screen, so long pages never stretch or crop the picture more. */}
      <div className="page-background" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen min-h-svh w-full max-w-lg flex-col items-center justify-center gap-6 px-4 py-8">
        {children}
      </div>
    </main>
  );
};

export default Layout;
