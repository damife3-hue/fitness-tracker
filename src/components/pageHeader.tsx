import type { ReactNode } from "react";
import { Link } from "react-router-dom";


type PageHeaderProps = {
  title: ReactNode; // the page title, can include a <span> for the mint-coloured word
  children?: ReactNode; // anything shown under the title, like a PlayerCard
  backTo?: string
};

export default function PageHeader({ title, children, backTo  }: PageHeaderProps) {
  return (
    <div className="signup-top">
      <div className="signup-heading">
        {backTo && (
          <h1>
              <Link to={backTo} className="back-link" aria-label="Go back">
                ‹
              </Link>
          </h1>
        )}
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}
