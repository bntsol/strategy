"use client";

import { ReactNode } from "react";
import { Link as LinkIcon } from "lucide-react";

interface HeadingProps {
  id?: string;
  children?: ReactNode;
}

function AnchorLink({ id }: { id?: string }) {
  if (!id) return null;
  return (
    <a
      href={`#${id}`}
      className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-brand-600 dark:hover:text-brand-400"
      aria-label="섹션 링크"
    >
      <LinkIcon size={14} className="inline" />
    </a>
  );
}

export function H1({ children }: HeadingProps) {
  return (
    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-5">
      {children}
    </h1>
  );
}

export function H2({ id, children }: HeadingProps) {
  return (
    <h2
      id={id}
      className="group text-xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700 scroll-mt-20"
    >
      {children}
      <AnchorLink id={id} />
    </h2>
  );
}

export function H3({ id, children }: HeadingProps) {
  return (
    <h3
      id={id}
      className="group text-lg font-semibold text-gray-900 dark:text-gray-100 mt-7 mb-3 scroll-mt-20"
    >
      {children}
      <AnchorLink id={id} />
    </h3>
  );
}

export function H4({ id, children }: HeadingProps) {
  return (
    <h4
      id={id}
      className="group text-base font-semibold text-gray-900 dark:text-gray-100 mt-5 mb-2 scroll-mt-20"
    >
      {children}
      <AnchorLink id={id} />
    </h4>
  );
}
