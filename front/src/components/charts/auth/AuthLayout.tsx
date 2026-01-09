import type { ReactNode } from "react";
import "./Auth.css";

type Props = {
  children: ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
