import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DirectoryStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}

export function DirectoryState({
  icon: Icon,
  title,
  description,
  children,
}: DirectoryStateProps) {
  return (
    <div className="directory-state">
      <div className="state-icon">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  );
}
