import type { ReactNode } from "react";

type PageHeaderProps = {
  title: ReactNode; // the page title, can include a <span> for the mint-coloured word
  children?: ReactNode; // anything shown under the title, like a PlayerCard
};

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="signup-top">
      <div className="signup-heading">
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}
