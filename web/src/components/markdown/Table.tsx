import { ReactNode } from "react";

export function TableWrapper({ children }: { children?: ReactNode }) {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full text-[0.85rem] leading-relaxed">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children?: ReactNode }) {
  return (
    <thead className="bg-gray-50 dark:bg-gray-800/80 text-gray-700 dark:text-gray-200 font-semibold text-left">
      {children}
    </thead>
  );
}

export function TableBody({ children }: { children?: ReactNode }) {
  return (
    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
      {children}
    </tbody>
  );
}

export function TableRow({ children }: { children?: ReactNode }) {
  return (
    <tr className="even:bg-gray-50/60 dark:even:bg-gray-800/20">
      {children}
    </tr>
  );
}

export function TableCell({ children }: { children?: ReactNode }) {
  return (
    <td className="px-4 py-2.5 text-gray-700 dark:text-gray-300 [word-break:keep-all]">
      {children}
    </td>
  );
}

export function TableHeader({ children }: { children?: ReactNode }) {
  return (
    <th className="px-4 py-2.5 text-left [word-break:keep-all]">
      {children}
    </th>
  );
}
