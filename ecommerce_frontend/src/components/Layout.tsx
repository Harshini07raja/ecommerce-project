import type { ReactNode } from "react";
import Navbar from "./Navbar";

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">{children}</div>
    </div>
  );
};

export default Layout;