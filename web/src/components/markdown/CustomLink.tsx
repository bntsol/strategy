import { ReactNode } from "react";
import { ExternalLink } from "lucide-react";

interface CustomLinkProps {
  href?: string;
  children?: ReactNode;
}

export default function CustomLink({ href, children }: CustomLinkProps) {
  const isExternal = href?.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-0.5"
      >
        {children}
        <ExternalLink size={14} className="inline shrink-0" />
      </a>
    );
  }

  return (
    <a href={href} className="text-brand-600 dark:text-brand-400 hover:underline">
      {children}
    </a>
  );
}
