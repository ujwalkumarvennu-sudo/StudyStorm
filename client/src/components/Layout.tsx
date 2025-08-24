import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import AuthModals from "./AuthModals";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-study-dark text-white font-poppins">
      <Navigation />
      <main>{children}</main>
      <Footer />
      <AuthModals />
    </div>
  );
}
