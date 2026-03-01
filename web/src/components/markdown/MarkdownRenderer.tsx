"use client";

import { isValidElement } from "react";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import CodeBlock from "./CodeBlock";
import Blockquote from "./Blockquote";
import {
  TableWrapper,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableHeader,
} from "./Table";
import { H1, H2, H3, H4 } from "./Heading";
import HorizontalRule from "./HorizontalRule";
import CustomLink from "./CustomLink";

const components: Components = {
  h1: ({ children }) => <H1>{children}</H1>,
  h2: ({ id, children }) => <H2 id={id}>{children}</H2>,
  h3: ({ id, children }) => <H3 id={id}>{children}</H3>,
  h4: ({ id, children }) => <H4 id={id}>{children}</H4>,
  hr: () => <HorizontalRule />,
  blockquote: ({ children }) => <Blockquote>{children}</Blockquote>,
  table: ({ children }) => <TableWrapper>{children}</TableWrapper>,
  thead: ({ children }) => <TableHead>{children}</TableHead>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  td: ({ children }) => <TableCell>{children}</TableCell>,
  th: ({ children }) => <TableHeader>{children}</TableHeader>,
  a: ({ href, children }) => (
    <CustomLink href={href}>{children}</CustomLink>
  ),
  pre: ({ children }) => {
    // Fenced code blocks produce <pre><code>...</code></pre>
    // Render CodeBlock directly from the code element's props
    if (isValidElement(children)) {
      const codeProps = children.props as Record<string, unknown>;
      const className = codeProps.className as string | undefined;
      const langClass = className?.includes("language-") ? className : undefined;
      return (
        <CodeBlock className={langClass}>
          {codeProps.children as React.ReactNode}
        </CodeBlock>
      );
    }
    return <pre>{children}</pre>;
  },
  code: ({ children }) => (
    <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-[0.875em] font-medium text-gray-800 dark:text-gray-200">
      {children}
    </code>
  ),
  // Better list rendering
  ul: ({ children }) => (
    <ul className="my-4 space-y-1.5 list-disc pl-6 marker:text-gray-400 dark:marker:text-gray-500">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 space-y-1.5 list-decimal pl-6 marker:text-gray-500 dark:marker:text-gray-400">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-[0.95rem] leading-[1.75] text-gray-700 dark:text-gray-300 [word-break:keep-all] pl-1">
      {children}
    </li>
  ),
  p: ({ children }) => (
    <p className="my-4 text-[0.95rem] leading-[1.8] text-gray-700 dark:text-gray-300 [word-break:keep-all]">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900 dark:text-gray-100">
      {children}
    </strong>
  ),
};

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="step-content">
      <ReactMarkdown
        remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
        rehypePlugins={[rehypeSlug]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
